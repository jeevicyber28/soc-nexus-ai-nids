import React, { useState } from 'react';
import { PredictionResult } from '../types';
import { CyberCard } from '../components/CyberCard';
import { SeverityBadge, VerdictBadge } from '../components/StatBadge';
import { socApi } from '../services/api';
import {
  Cpu,
  Zap,
  RotateCcw,
  Sparkles,
  TrendingUp,
  Sliders,
  CheckCircle2,
  AlertTriangle,
  ArrowRight
} from 'lucide-react';
import { soundFx } from '../components/AudioAlerts';

export const DetectionTestBench: React.FC = () => {
  const [formData, setFormData] = useState<Record<string, any>>({
    duration: 0.0,
    protocol_type: 'tcp',
    service: 'http',
    flag: 'SF',
    src_bytes: 350,
    dst_bytes: 2400,
    logged_in: 1,
    count: 4,
    srv_count: 4,
    serror_rate: 0.0,
    same_srv_rate: 1.0,
    diff_srv_rate: 0.0,
    dst_host_count: 120,
    dst_host_srv_count: 240,
    dst_host_same_srv_rate: 1.0,
    dst_host_diff_srv_rate: 0.0,
    dst_host_same_src_port_rate: 0.1,
    dst_host_srv_diff_host_rate: 0.0,
    dst_host_serror_rate: 0.0,
    dst_host_srv_serror_rate: 0.0,
    dst_host_rerror_rate: 0.0,
    model_name: 'best'
  });

  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<PredictionResult | null>(null);

  const presets = {
    normal: {
      name: 'Normal Web Flow',
      badgeClass: 'bg-emerald-400',
      data: {
        duration: 0.5, protocol_type: 'tcp', service: 'http', flag: 'SF',
        src_bytes: 420, dst_bytes: 3800, logged_in: 1, count: 6, srv_count: 6,
        serror_rate: 0.0, same_srv_rate: 1.0, diff_srv_rate: 0.0,
        dst_host_count: 140, dst_host_srv_count: 245, dst_host_same_srv_rate: 1.0,
        dst_host_diff_srv_rate: 0.0, dst_host_same_src_port_rate: 0.08,
        dst_host_srv_diff_host_rate: 0.0, dst_host_serror_rate: 0.0, dst_host_srv_serror_rate: 0.0,
        dst_host_rerror_rate: 0.0
      }
    },
    dos: {
      name: 'DoS Neptune SYN Flood',
      badgeClass: 'bg-[#ef4444]',
      data: {
        duration: 0.0, protocol_type: 'tcp', service: 'private', flag: 'S0',
        src_bytes: 0, dst_bytes: 0, logged_in: 0, count: 380, srv_count: 220,
        serror_rate: 1.0, same_srv_rate: 0.04, diff_srv_rate: 0.96,
        dst_host_count: 255, dst_host_srv_count: 4, dst_host_same_srv_rate: 0.01,
        dst_host_diff_srv_rate: 0.99, dst_host_same_src_port_rate: 0.0,
        dst_host_srv_diff_host_rate: 0.0, dst_host_serror_rate: 1.0, dst_host_srv_serror_rate: 1.0,
        dst_host_rerror_rate: 0.0
      }
    },
    probe: {
      name: 'Port Sweep Probe (Nmap)',
      badgeClass: 'bg-[#f97316]',
      data: {
        duration: 0.1, protocol_type: 'tcp', service: 'other', flag: 'REJ',
        src_bytes: 0, dst_bytes: 0, logged_in: 0, count: 140, srv_count: 2,
        serror_rate: 0.0, same_srv_rate: 0.01, diff_srv_rate: 0.99,
        dst_host_count: 255, dst_host_srv_count: 2, dst_host_same_srv_rate: 0.01,
        dst_host_diff_srv_rate: 0.99, dst_host_same_src_port_rate: 0.95,
        dst_host_srv_diff_host_rate: 0.0, dst_host_serror_rate: 0.0, dst_host_srv_serror_rate: 0.0,
        dst_host_rerror_rate: 0.95
      }
    },
    smurf: {
      name: 'Smurf ICMP Flood',
      badgeClass: 'bg-[#ef4444]',
      data: {
        duration: 0.0, protocol_type: 'icmp', service: 'eco_i', flag: 'SF',
        src_bytes: 1032, dst_bytes: 0, logged_in: 0, count: 511, srv_count: 511,
        serror_rate: 0.0, same_srv_rate: 1.0, diff_srv_rate: 0.0,
        dst_host_count: 255, dst_host_srv_count: 255, dst_host_same_srv_rate: 1.0,
        dst_host_diff_srv_rate: 0.0, dst_host_same_src_port_rate: 1.0,
        dst_host_srv_diff_host_rate: 0.0, dst_host_serror_rate: 0.0, dst_host_srv_serror_rate: 0.0,
        dst_host_rerror_rate: 0.0
      }
    }
  };

  const applyPreset = (key: keyof typeof presets) => {
    soundFx.playClick();
    setFormData((prev) => ({
      ...prev,
      ...presets[key].data
    }));
  };

  const handleInputChange = (field: string, value: any) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleRunInference = async () => {
    setLoading(true);
    soundFx.playClick();
    try {
      const res = await socApi.predictTraffic(formData);
      setResult(res);
      if (res.verdict === 'ATTACK') {
        soundFx.playAlert();
      } else {
        soundFx.playSuccess();
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6 select-none">
      {/* Presets Header */}
      <CyberCard
        title="Interactive Machine Learning Test Bench"
        eyebrow="NSL-KDD 20-FEATURE BENCHMARK"
        variant="yellow"
        shadow="lg"
      >
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="space-y-1">
            <h4 className="text-sm font-cabinet font-extrabold text-black uppercase">
              Instant Attack Vectors & Test Presets
            </h4>
            <p className="text-xs font-satoshi text-black/70 font-medium">
              Apply realistic benchmark vectors or tweak individual features to test real-time classification.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            {Object.entries(presets).map(([k, p]) => (
              <button
                key={k}
                onClick={() => applyPreset(k as any)}
                className="bg-white text-black hover:bg-black hover:text-[#ffe17c] px-3.5 py-2 text-xs font-cabinet font-extrabold rounded-xl border-2 border-black shadow-[2px_2px_0px_0px_#000] hover:translate-x-[1px] hover:translate-y-[1px] transition-all flex items-center gap-2"
              >
                <span className={`w-2.5 h-2.5 rounded-full border border-black shrink-0 ${p.badgeClass}`} />
                <span>{p.name}</span>
              </button>
            ))}
          </div>
        </div>
      </CyberCard>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Form Controls */}
        <CyberCard
          title="Network Vector Parameters"
          eyebrow="FEATURE TUNING"
          variant="white"
          shadow="lg"
          className="lg:col-span-2"
          action={
            <div className="flex items-center gap-2">
              <label className="text-xs font-cabinet font-extrabold text-black">Classifier:</label>
              <select
                value={formData.model_name}
                onChange={(e) => handleInputChange('model_name', e.target.value)}
                className="px-3 py-1.5 rounded-xl bg-[#ffe17c] border-2 border-black text-xs font-cabinet font-extrabold text-black focus:outline-none shadow-[2px_2px_0px_0px_#000]"
              >
                <option value="best">Random Forest (96.7% Precision)</option>
                <option value="decisiontree">Decision Tree (76.0% Acc)</option>
              </select>
            </div>
          }
        >
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3.5 text-xs font-mono">
            <div>
              <label className="text-[11px] text-black font-cabinet font-extrabold uppercase">Protocol</label>
              <select
                value={formData.protocol_type}
                onChange={(e) => handleInputChange('protocol_type', e.target.value)}
                className="mt-1 w-full px-3 py-1.5 rounded-lg bg-[#fdfbf7] border-2 border-black text-black font-bold focus:outline-none"
              >
                <option value="tcp">TCP</option>
                <option value="udp">UDP</option>
                <option value="icmp">ICMP</option>
              </select>
            </div>

            <div>
              <label className="text-[11px] text-black font-cabinet font-extrabold uppercase">Service</label>
              <select
                value={formData.service}
                onChange={(e) => handleInputChange('service', e.target.value)}
                className="mt-1 w-full px-3 py-1.5 rounded-lg bg-[#fdfbf7] border-2 border-black text-black font-bold focus:outline-none"
              >
                <option value="http">http (80)</option>
                <option value="private">private</option>
                <option value="ftp">ftp (21)</option>
                <option value="domain_u">domain_u (53)</option>
                <option value="eco_i">eco_i (ICMP)</option>
                <option value="other">other</option>
              </select>
            </div>

            <div>
              <label className="text-[11px] text-black font-cabinet font-extrabold uppercase">TCP Flag</label>
              <select
                value={formData.flag}
                onChange={(e) => handleInputChange('flag', e.target.value)}
                className="mt-1 w-full px-3 py-1.5 rounded-lg bg-[#fdfbf7] border-2 border-black text-black font-bold focus:outline-none"
              >
                <option value="SF">SF (Normal SYN/FIN)</option>
                <option value="S0">S0 (SYN no ACK)</option>
                <option value="REJ">REJ (Connection Rejected)</option>
                <option value="RSTR">RSTR (Reset RST)</option>
              </select>
            </div>

            <div>
              <label className="text-[11px] text-black font-cabinet font-extrabold uppercase">src_bytes</label>
              <input
                type="number"
                value={formData.src_bytes}
                onChange={(e) => handleInputChange('src_bytes', parseFloat(e.target.value) || 0)}
                className="mt-1 w-full px-3 py-1.5 rounded-lg bg-[#fdfbf7] border-2 border-black text-black font-bold focus:outline-none"
              />
            </div>

            <div>
              <label className="text-[11px] text-black font-cabinet font-extrabold uppercase">dst_bytes</label>
              <input
                type="number"
                value={formData.dst_bytes}
                onChange={(e) => handleInputChange('dst_bytes', parseFloat(e.target.value) || 0)}
                className="mt-1 w-full px-3 py-1.5 rounded-lg bg-[#fdfbf7] border-2 border-black text-black font-bold focus:outline-none"
              />
            </div>

            <div>
              <label className="text-[11px] text-black font-cabinet font-extrabold uppercase">logged_in</label>
              <select
                value={formData.logged_in}
                onChange={(e) => handleInputChange('logged_in', parseInt(e.target.value) || 0)}
                className="mt-1 w-full px-3 py-1.5 rounded-lg bg-[#fdfbf7] border-2 border-black text-black font-bold focus:outline-none"
              >
                <option value={1}>1 (Logged In)</option>
                <option value={0}>0 (Anonymous)</option>
              </select>
            </div>

            <div>
              <label className="text-[11px] text-black font-cabinet font-extrabold uppercase">count</label>
              <input
                type="number"
                value={formData.count}
                onChange={(e) => handleInputChange('count', parseFloat(e.target.value) || 0)}
                className="mt-1 w-full px-3 py-1.5 rounded-lg bg-[#fdfbf7] border-2 border-black text-black font-bold focus:outline-none"
              />
            </div>

            <div>
              <label className="text-[11px] text-black font-cabinet font-extrabold uppercase">srv_count</label>
              <input
                type="number"
                value={formData.srv_count}
                onChange={(e) => handleInputChange('srv_count', parseFloat(e.target.value) || 0)}
                className="mt-1 w-full px-3 py-1.5 rounded-lg bg-[#fdfbf7] border-2 border-black text-black font-bold focus:outline-none"
              />
            </div>

            <div>
              <label className="text-[11px] text-black font-cabinet font-extrabold uppercase">serror_rate</label>
              <input
                type="number"
                step="0.05"
                min="0"
                max="1"
                value={formData.serror_rate}
                onChange={(e) => handleInputChange('serror_rate', parseFloat(e.target.value) || 0)}
                className="mt-1 w-full px-3 py-1.5 rounded-lg bg-[#fdfbf7] border-2 border-black text-black font-bold focus:outline-none"
              />
            </div>

            <div>
              <label className="text-[11px] text-black font-cabinet font-extrabold uppercase">same_srv_rate</label>
              <input
                type="number"
                step="0.05"
                min="0"
                max="1"
                value={formData.same_srv_rate}
                onChange={(e) => handleInputChange('same_srv_rate', parseFloat(e.target.value) || 0)}
                className="mt-1 w-full px-3 py-1.5 rounded-lg bg-[#fdfbf7] border-2 border-black text-black font-bold focus:outline-none"
              />
            </div>

            <div>
              <label className="text-[11px] text-black font-cabinet font-extrabold uppercase">diff_srv_rate</label>
              <input
                type="number"
                step="0.05"
                min="0"
                max="1"
                value={formData.diff_srv_rate}
                onChange={(e) => handleInputChange('diff_srv_rate', parseFloat(e.target.value) || 0)}
                className="mt-1 w-full px-3 py-1.5 rounded-lg bg-[#fdfbf7] border-2 border-black text-black font-bold focus:outline-none"
              />
            </div>

            <div>
              <label className="text-[11px] text-black font-cabinet font-extrabold uppercase">dst_host_count</label>
              <input
                type="number"
                value={formData.dst_host_count}
                onChange={(e) => handleInputChange('dst_host_count', parseFloat(e.target.value) || 0)}
                className="mt-1 w-full px-3 py-1.5 rounded-lg bg-[#fdfbf7] border-2 border-black text-black font-bold focus:outline-none"
              />
            </div>
          </div>

          <div className="mt-6 pt-4 border-t-2 border-black flex items-center justify-between">
            <button
              onClick={() => applyPreset('normal')}
              className="bg-[#b7c6c2] text-black hover:bg-white px-4 py-2 text-xs font-cabinet font-extrabold rounded-xl border-2 border-black shadow-[2px_2px_0px_0px_#000] hover:translate-x-[1px] hover:translate-y-[1px] transition-all flex items-center gap-1.5"
            >
              <RotateCcw className="w-3.5 h-3.5" /> Reset to Normal
            </button>

            <button
              onClick={handleRunInference}
              disabled={loading}
              className="btn-neo-primary px-6 py-3 text-xs uppercase flex items-center gap-2 shadow-[6px_6px_0px_0px_#000] disabled:opacity-50"
            >
              <Zap className="w-4 h-4 fill-[#ffe17c]" />
              {loading ? 'Evaluating Model...' : 'Execute AI Prediction'}
            </button>
          </div>
        </CyberCard>

        {/* Prediction Result Display */}
        <CyberCard
          title="Inference Verdict"
          eyebrow="PREDICTION OUTPUT"
          variant="sage"
          shadow="lg"
        >
          {result ? (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-[10px] font-cabinet font-extrabold text-black/70 uppercase">CLASSIFICATION</span>
                  <div className="mt-1">
                    <VerdictBadge verdict={result.verdict} />
                  </div>
                </div>
                <div className="text-right">
                  <span className="text-[10px] font-cabinet font-extrabold text-black/70 uppercase">SEVERITY LEVEL</span>
                  <div className="mt-1">
                    <SeverityBadge severity={result.severity} />
                  </div>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-white border-2 border-black shadow-[3px_3px_0px_0px_#000] space-y-1">
                <div className="text-[10px] font-cabinet font-extrabold text-black/60 uppercase">DETECTED ATTACK TYPE</div>
                <div className="text-base font-cabinet font-extrabold text-black">{result.attack_type}</div>
                <div className="text-xs text-black/70 flex items-center justify-between pt-1 font-mono">
                  <span>Engine: <strong>{result.model_used}</strong></span>
                  <span className="text-black font-extrabold bg-[#ffe17c] px-2 py-0.5 rounded border border-black">
                    MITRE {result.mitre_technique}
                  </span>
                </div>
              </div>

              {/* Probability Gauge */}
              <div className="bg-white p-3 rounded-xl border-2 border-black shadow-[3px_3px_0px_0px_#000]">
                <div className="flex justify-between text-xs mb-1 font-cabinet font-extrabold">
                  <span className="text-black">Attack Probability</span>
                  <span className="text-red-600 font-mono text-sm">{result.attack_probability}%</span>
                </div>
                <div className="w-full h-3 rounded-full bg-slate-100 border-2 border-black overflow-hidden p-0.5">
                  <div
                    className="bg-gradient-to-r from-emerald-400 via-amber-400 to-red-500 h-full rounded-full transition-all duration-700"
                    style={{ width: `${result.attack_probability}%` }}
                  />
                </div>
              </div>

              {/* Feature Contributions */}
              <div>
                <span className="text-[11px] font-cabinet font-extrabold text-black uppercase tracking-wider">
                  Top Contributing NSL-KDD Features
                </span>
                <div className="mt-2 space-y-2 text-xs font-mono">
                  {result.feature_contributions.map((fc) => (
                    <div
                      key={fc.feature}
                      className="p-2.5 rounded-xl bg-white border-2 border-black flex items-center justify-between shadow-[2px_2px_0px_0px_#000]"
                    >
                      <div>
                        <span className="font-extrabold text-black">{fc.feature}</span>
                        <span className="text-black/60 text-[10px] ml-2">val: {fc.value}</span>
                      </div>
                      <span className="text-black font-extrabold bg-[#ffe17c] px-1.5 py-0.5 rounded border border-black">
                        +{fc.importance}%
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            <div className="py-20 text-center text-xs text-black/60">
              <Cpu className="w-12 h-12 mx-auto mb-3 text-black animate-pulse" />
              Configure feature vector parameters and click <br />
              <strong className="text-black font-extrabold">"Execute AI Prediction"</strong> to view classification.
            </div>
          )}
        </CyberCard>
      </div>
    </div>
  );
};
