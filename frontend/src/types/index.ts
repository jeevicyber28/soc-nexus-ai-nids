export type Severity = 'Critical' | 'High' | 'Medium' | 'Low';
export type AlertStatus = 'Open' | 'Investigating' | 'Contained' | 'Resolved' | 'Closed';

export interface TrafficPacket {
  id: string;
  timestamp: string;
  src_ip: string;
  src_port: number;
  dst_ip: string;
  dst_port: number;
  protocol: string;
  service: string;
  flag: string;
  src_bytes: number;
  dst_bytes: number;
  verdict: 'ATTACK' | 'NORMAL';
  attack_type: string;
  severity: Severity;
  confidence: number;
  attack_probability?: number;
  normal_probability?: number;
  mitre_technique?: string;
  model_used?: string;
  raw_features?: Record<string, any>;
  process?: string;
  capture_source?: string;
}

export interface Alert {
  id: number;
  timestamp: string;
  severity: Severity;
  source: string;
  host: string;
  sourceIp: string;
  destinationIp: string;
  title: string;
  description: string;
  status: AlertStatus;
  techniqueId: string;
  tactic?: string;
  domain?: string;
  hash?: string;
  process?: string;
  pid?: number;
  confidence?: number;
}

export interface Endpoint {
  hostname: string;
  ip: string;
  os: string;
  status: 'Online' | 'Isolated' | 'Offline';
  risk: Severity;
  agent: string;
  last_seen: string;
  active_user: string;
  isolation_state: string;
  processes: {
    name: string;
    pid: number;
    risk: 'Normal' | 'Suspicious' | 'Terminated';
    cmd: string;
  }[];
}

export interface Incident {
  id: string;
  title: string;
  severity: Severity;
  status: 'New' | 'Investigating' | 'Contained' | 'Resolved';
  createdAt: string;
  affectedHosts: string[];
  relatedAlertIds: number[];
  assignedAnalyst: string;
  responseApproved: boolean;
  responseAction?: string;
  containmentLog: string[];
}

export interface ThreatIntel {
  indicator: string;
  type: string;
  verdict: string;
  score: string;
  confidence: number;
  owner: string;
  country: string;
  asn: string;
  threat_actor: string;
  tags: string[];
  last_analysis: string;
}

export interface MitreTechniqueItem {
  tactic: string;
  technique_id: string;
  technique_name: string;
  description: string;
  alerts: number[];
  status: string;
}

export interface FeatureContribution {
  feature: string;
  importance: number;
  value: any;
  risk_indicator: 'High' | 'Normal';
}

export interface PredictionResult {
  verdict: 'ATTACK' | 'NORMAL';
  attack_type: string;
  confidence: number;
  attack_probability: number;
  normal_probability: number;
  severity: Severity;
  mitre_technique: string;
  model_used: string;
  feature_contributions: FeatureContribution[];
}

export interface OverviewMetrics {
  threat_score: number;
  defcon_level: string;
  packets_inspected: number;
  attacks_detected: number;
  critical_alerts: number;
  high_alerts: number;
  open_alerts: number;
  investigating_alerts: number;
  contained_alerts: number;
  active_incidents: number;
  recent_alerts: Alert[];
  endpoints_monitored: number;
  mitre_tactics_count: number;
  system_status: string;
}

export interface TrafficEvent {
  id: number;
  timestamp: string;
  source_ip: string;
  destination_ip: string;
  source_port: number;
  destination_port: number;
  protocol: string;
  packet_size: number;
  prediction: 'NORMAL' | 'ATTACK';
  attack_type: string;
  confidence: number;
  model_name: string;
  severity?: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL' | 'NORMAL';
  process?: string;
  capture_source?: string;
}

export interface NetworkHardwareStatus {
  local_ip: string;
  active_adapter: string;
  capture_mode: string;
  scapy_engine: string;
  active_wan_connections: number;
  bytes_sent: number;
  bytes_recv: number;
  packets_sent: number;
  packets_recv: number;
  total_packets_inspected: number;
}

export interface DashboardStats {
  total_traffic: number;
  normal_traffic: number;
  attacks_detected: number;
  open_alerts: number;
  detection_rate: number;
  protocol_distribution: Record<string, number>;
  attack_distribution: Record<string, number>;
  severity_distribution: Record<string, number>;
  time_series: Array<{
    time: string;
    prediction: string;
    confidence: number;
    attack_type: string;
    protocol: string;
  }>;
  network_hardware?: NetworkHardwareStatus;
}

export interface AuditLog {
  id: number;
  user_email: string;
  action: string;
  endpoint: string;
  ip_address: string;
  timestamp: string;
}

export interface MLModelMetrics {
  dataset_name: string;
  feature_count: number;
  training_date: string;
  selected_model: string;
  features?: string[];
  feature_importance?: Record<string, number>;
  models?: {
    DecisionTree?: {
      accuracy: number;
      precision: number;
      recall: number;
      f1_score: number;
      confusion_matrix?: {
        true_normal: number;
        false_attack: number;
        false_normal: number;
        true_attack: number;
      };
    };
    RandomForest?: {
      accuracy: number;
      precision: number;
      recall: number;
      f1_score: number;
      confusion_matrix?: {
        true_normal: number;
        false_attack: number;
        false_normal: number;
        true_attack: number;
      };
    };
  };
}
