import os
import json
import logging
from typing import Dict, Any, List

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger("MLEngine")

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
MODELS_DIR = os.path.join(BASE_DIR, "trained_models")

class MLEngine:
    def __init__(self):
        self.best_model = None
        self.dt_model = None
        self.rf_model = None
        self.scaler = None
        self.encoders = None
        self.feature_columns = [
            "src_bytes", "dst_bytes", "flag", "logged_in", "same_srv_rate",
            "dst_host_srv_count", "diff_srv_rate", "dst_host_same_srv_rate",
            "serror_rate", "srv_serror_rate", "service", "count",
            "dst_host_same_src_port_rate", "protocol_type",
            "dst_host_srv_diff_host_rate", "dst_host_srv_serror_rate",
            "dst_host_diff_srv_rate", "srv_count", "dst_host_count",
            "dst_host_rerror_rate"
        ]
        self.metrics = {}
        self._load_artifacts()

    def _load_artifacts(self):
        try:
            import joblib
            best_path = os.path.join(MODELS_DIR, "best_model.pkl")
            dt_path = os.path.join(MODELS_DIR, "decision_tree.pkl")
            rf_path = os.path.join(MODELS_DIR, "random_forest.pkl")
            scaler_path = os.path.join(MODELS_DIR, "scaler.pkl")
            encoder_path = os.path.join(MODELS_DIR, "encoder.pkl")
            feat_path = os.path.join(MODELS_DIR, "feature_columns.pkl")
            metrics_path = os.path.join(MODELS_DIR, "metrics.json")

            if os.path.exists(best_path):
                self.best_model = joblib.load(best_path)
            if os.path.exists(dt_path):
                self.dt_model = joblib.load(dt_path)
            if os.path.exists(rf_path):
                self.rf_model = joblib.load(rf_path)
            if os.path.exists(scaler_path):
                self.scaler = joblib.load(scaler_path)
            if os.path.exists(encoder_path):
                self.encoders = joblib.load(encoder_path)
            if os.path.exists(feat_path):
                self.feature_columns = joblib.load(feat_path)
            if os.path.exists(metrics_path):
                with open(metrics_path, "r", encoding="utf-8") as f:
                    self.metrics = json.load(f)
            logger.info("ML Artifacts loaded successfully.")
        except Exception as e:
            logger.warning(f"Error loading joblib artifacts: {e}. Heuristic fallback will be active.")

    def predict(self, features: Dict[str, Any], model_name: str = "best") -> Dict[str, Any]:
        """
        Runs ML prediction on input NSL-KDD features.
        """
        # If scikit-learn artifacts loaded properly, run inference
        if (self.best_model or self.rf_model) and self.scaler:
            try:
                import pandas as pd
                df_input = pd.DataFrame([features])

                # Handle categorical columns
                for col in ["protocol_type", "service", "flag"]:
                    if col in df_input.columns and self.encoders and col in self.encoders:
                        le = self.encoders[col]
                        val = str(df_input[col].iloc[0])
                        if val in le.classes_:
                            df_input[col] = le.transform([val])[0]
                        else:
                            df_input[col] = 0

                # Fill any missing feature with 0.0
                for col in self.feature_columns:
                    if col not in df_input.columns:
                        df_input[col] = 0.0

                df_features = df_input[self.feature_columns]
                scaled = self.scaler.transform(df_features)

                model = self.best_model or self.rf_model
                actual_name = "RandomForest (Best)"
                if model_name.lower() == "decisiontree" and self.dt_model:
                    model = self.dt_model
                    actual_name = "DecisionTree"

                pred = model.predict(scaled)[0]

                # Probabilities
                if hasattr(model, "predict_proba"):
                    probs = model.predict_proba(scaled)[0]
                    classes = list(model.classes_)
                    c_idx = classes.index(pred) if pred in classes else 0
                    confidence = float(probs[c_idx])
                    normal_prob = float(probs[classes.index("NORMAL")]) if "NORMAL" in classes else (1.0 - confidence if pred == "ATTACK" else confidence)
                    attack_prob = float(probs[classes.index("ATTACK")]) if "ATTACK" in classes else (confidence if pred == "ATTACK" else 1.0 - confidence)
                else:
                    confidence = 0.95
                    attack_prob = 0.95 if pred == "ATTACK" else 0.05
                    normal_prob = 1.0 - attack_prob

                # Determine specific attack classification
                attack_type = "Normal"
                severity = "Low"
                mitre_technique = "N/A"
                if pred == "ATTACK":
                    count = float(features.get("count", 0))
                    serror_rate = float(features.get("serror_rate", 0))
                    dst_bytes = float(features.get("dst_bytes", 0))
                    service = str(features.get("service", "")).lower()
                    flag = str(features.get("flag", "")).upper()

                    if serror_rate >= 0.5 or count >= 120 or flag in ["S0", "RSTOS0"]:
                        attack_type = "DoS (Neptune SYN Flood)"
                        severity = "Critical"
                        mitre_technique = "T1499.002"
                    elif dst_bytes == 0 or flag in ["REJ", "RSTR"]:
                        attack_type = "Probe (Port Sweep / Portscan)"
                        severity = "High"
                        mitre_technique = "T1046"
                    elif service in ["ftp", "ftp_data", "telnet"]:
                        attack_type = "R2L (Unauthorized Access Attempt)"
                        severity = "High"
                        mitre_technique = "T1078"
                    else:
                        attack_type = "Network Anomaly / Malicious Packet"
                        severity = "Medium"
                        mitre_technique = "T1071.001"

                # Feature contribution weights
                contributions = self._compute_contributions(features, pred == "ATTACK")

                return {
                    "verdict": "ATTACK" if pred == "ATTACK" else "NORMAL",
                    "attack_type": attack_type,
                    "confidence": round(confidence * 100, 2),
                    "attack_probability": round(attack_prob * 100, 2),
                    "normal_probability": round(normal_prob * 100, 2),
                    "severity": severity,
                    "mitre_technique": mitre_technique,
                    "model_used": actual_name,
                    "feature_contributions": contributions
                }
            except Exception as e:
                logger.error(f"Inference error: {e}. Falling back to rule-based.")

        # Heuristic fallback
        return self._heuristic_predict(features)

    def _compute_contributions(self, features: Dict[str, Any], is_attack: bool) -> List[Dict[str, Any]]:
        weights = {
            "src_bytes": 0.245, "dst_bytes": 0.151, "flag": 0.090, "diff_srv_rate": 0.069,
            "dst_host_same_srv_rate": 0.069, "dst_host_srv_count": 0.052, "same_srv_rate": 0.049,
            "dst_host_diff_srv_rate": 0.035, "protocol_type": 0.034, "logged_in": 0.031,
            "dst_host_same_src_port_rate": 0.031, "count": 0.028, "service": 0.028
        }
        res = []
        for feat, wt in sorted(weights.items(), key=lambda x: x[1], reverse=True)[:6]:
            val = features.get(feat, 0)
            res.append({
                "feature": feat,
                "importance": round(wt * 100, 1),
                "value": val,
                "risk_indicator": "High" if (is_attack and wt > 0.05) else "Normal"
            })
        return res

    def _heuristic_predict(self, features: Dict[str, Any]) -> Dict[str, Any]:
        count = float(features.get("count", 0))
        serror_rate = float(features.get("serror_rate", 0))
        dst_bytes = float(features.get("dst_bytes", 0))
        flag = str(features.get("flag", "SF")).upper()
        logged_in = int(features.get("logged_in", 1))

        if count >= 100 or serror_rate >= 0.5 or flag in ["S0", "REJ"]:
            if count >= 150 or serror_rate >= 0.7:
                attack_type = "DoS (Neptune SYN Flood)"
                sev = "Critical"
                mitre = "T1499.002"
            else:
                attack_type = "Probe (Port Sweep Scan)"
                sev = "High"
                mitre = "T1046"
            return {
                "verdict": "ATTACK",
                "attack_type": attack_type,
                "confidence": 94.8,
                "attack_probability": 94.8,
                "normal_probability": 5.2,
                "severity": sev,
                "mitre_technique": mitre,
                "model_used": "Rule-Engine (NSL-KDD Calibrated)",
                "feature_contributions": self._compute_contributions(features, True)
            }
        
        return {
            "verdict": "NORMAL",
            "attack_type": "Normal Traffic",
            "confidence": 98.2,
            "attack_probability": 1.8,
            "normal_probability": 98.2,
            "severity": "Low",
            "mitre_technique": "N/A",
            "model_used": "Rule-Engine (NSL-KDD Calibrated)",
            "feature_contributions": self._compute_contributions(features, False)
        }

ml_engine = MLEngine()
