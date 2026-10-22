import React, { useEffect, useState } from 'react';
import { dashboardApi, socApi, trafficApi } from '../services/api';
import { DashboardStats, TrafficPacket, NetworkHardwareStatus } from '../types';
import { CyberCard } from '../components/CyberCard';
import {
  ShieldAlert,
  Activity,
  Cpu,
  BarChart3,
  RefreshCw,
  Zap,
  ArrowRight,
  TrendingUp,
  Sliders,
  CheckCircle,
  AlertTriangle,
  Flame,
  Radio,
  ExternalLink,
  Wifi,
  Terminal,
  Globe
} from 'lucide-react';
import {
  AreaChart,
  Area,
  ResponsiveContainer,
  XAxis,
  YAxis,
  Tooltip,
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar
} from 'recharts';
import { soundFx } from '../components/AudioAlerts';

interface NIDSDashboardProps {
  onNavigate: (tab: string) => void;
  onSimulateBurst: () => void;
  packets?: TrafficPacket[];
}

export const NIDSDashboard: React.FC<NIDSDashboardProps> = ({ onNavigate, onSimulateBurst, packets = [] }) => {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [loading, setLoading] = useState(true);
  const [simulating, setSimulating] = useState(false);
  const [hardware, setHardware] = useState<NetworkHardwareStatus | null>(null);
  const [fetchedPackets, setFetchedPackets] = useState<any[]>([]);

  const fetchStats = async () => {
    try {
      const data = await dashboardApi.getStats();
      setStats(data);
      if (data?.network_hardware) {
        setHardware(data.network_hardware);
      }
    } catch (err) {
      console.error('Failed to load stats', err);
    } finally {
      setLoading(false);
    }
  };

  const fetchHardwareAndHistory = async () => {
    try {
      const hw = await trafficApi.getNetworkStatus();
      if (hw) setHardware(hw);
      const hist = await trafficApi.getHistory(8);
      if (hist && hist.length > 0) {
        setFetchedPackets(hist);
      }
    } catch (e) {
      console.error('Failed to load hardware status', e);
    }
  };

  useEffect(() => {
    fetchStats();
    fetchHardwareAndHistory();
    const interval = setInterval(() => {
      fetchStats();
      fetchHardwareAndHistory();
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  const handleSimulateAttack = () => {
    soundFx.playAlert();
    setSimulating(true);
    onSimulateBurst();
    setTimeout(() => {
      setSimulating(false);
      fetchStats();
      fetchHardwareAndHistory();
    }, 700);
  };

  // Convert real live packets from props or fetched history into dashboard rows
  const displayPackets = (packets && packets.length > 0)
    ? packets.slice(0, 6).map((p) => ({
        id: p.id,
        badge: p.verdict === 'ATTACK' ? (p.attack_type?.includes('Probe') ? 'PROBE' : 'ATTACK') : 'NORMAL',
        badgeBg: p.verdict === 'ATTACK' ? (p.attack_type?.includes('Probe') ? 'bg-[#f97316]' : 'bg-[#ef4444]') : 'bg-emerald-400',
        badgeText: p.verdict === 'ATTACK' ? 'text-white' : 'text-black',
        src_ip: p.src_ip,
        src_port: p.src_port,
        dst_ip: p.dst_ip,
        dst_port: p.dst_port,
        label: p.verdict === 'ATTACK' ? p.attack_type : `${p.service ? p.service.toUpperCase() : 'HTTP'} Flow`,
        confidence: `${(p.confidence * 100).toFixed(1)}%`,
        protocol: `${p.protocol} ${p.flag || 'SF'}`,
        process: p.process || 'Active Socket',
        time: 'Live wire'
      }))
    : (fetchedPackets.length > 0
        ? fetchedPackets.slice(0, 6).map((t) => ({
            id: `PKT-${t.id}`,
            badge: t.prediction === 'ATTACK' ? (t.attack_type?.includes('Probe') ? 'PROBE' : 'ATTACK') : 'NORMAL',
            badgeBg: t.prediction === 'ATTACK' ? (t.attack_type?.includes('Probe') ? 'bg-[#f97316]' : 'bg-[#ef4444]') : 'bg-emerald-400',
            badgeText: t.prediction === 'ATTACK' ? 'text-white' : 'text-black',
            src_ip: t.source_ip,
            src_port: t.source_port,
            dst_ip: t.destination_ip,
            dst_port: t.destination_port,
            label: t.prediction === 'ATTACK' ? t.attack_type : 'Authorized Flow',
            confidence: `${(t.confidence * 100).toFixed(1)}%`,
            protocol: t.protocol,
            process: t.process || 'Wi-Fi Adapter',
            time: 'Captured'
          }))
        : []);

  const protocolData = [
    { name: 'TCP', count: stats?.protocol_distribution?.TCP || 34, color: '#171e19' },
    { name: 'UDP', count: stats?.protocol_distribution?.UDP || 12, color: '#ffe17c' },
    { name: 'ICMP', count: stats?.protocol_distribution?.ICMP || 4, color: '#b7c6c2' }
  ];

  const attackPieData = [
    { name: 'Normal Benign', value: stats?.normal_traffic || 35, color: '#10b981' },
    { name: 'DoS / SYN Flood', value: 12, color: '#ef4444' },
    { name: 'Port Scan / Probe', value: 6, color: '#f97316' },
    { name: 'R2L / Unauthorized', value: 3, color: '#ffe17c' }
  ];

  return (
    <div className="space-y-8 select-none">
      {/* Hero Headline from Demo UI */}
      <div className="border-2 border-black bg-[#ffe17c] p-8 rounded-3xl shadow-[8px_8px_0px_0px_#000] relative overflow-hidden">
        {/* Radial dot overlay */}
        <div className="absolute inset-0 bg-neo-yellow-dots opacity-40 pointer-events-none" />

        <div className="relative z-10 max-w-4xl space-y-4">
          <div className="inline-flex items-center gap-2 bg-white text-black px-4 py-1.5 rounded-full border-2 border-black shadow-[2px_2px_0px_0px_#000]">
            <span className="w-2.5 h-2.5 rounded-full bg-black animate-pulse" />
            <span className="font-cabinet font-extrabold text-xs tracking-wider uppercase">
              NEW: AI AUTONOMOUS NIDS & SOC FUSION 2.0
            </span>
          </div>

          <h1 className="font-cabinet font-extrabold text-4xl sm:text-5xl lg:text-6xl text-black tracking-tighter uppercase leading-[1.05]">
            STOP ATTACKS{' '}
            <span className="text-stroke-brutal inline-block">AUTONOMOUS</span>{' '}
            AT LINE SPEED.
          </h1>

          <p className="font-satoshi text-base sm:text-lg text-black/80 font-medium max-w-3xl leading-relaxed">
            Supervised Machine Learning inference trained on the NSL-KDD benchmark dataset. Detect Neptune SYN floods, port sweeps, and Cobalt Strike C2 tunnels in under <strong className="text-black font-extrabold">1.4ms</strong> with zero alert fatigue.
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <button
              onClick={() => {
                soundFx.playClick();
                onNavigate('traffic');
              }}
              className="btn-neo-primary px-6 py-3.5 text-xs uppercase flex items-center gap-2 tracking-wider shadow-[6px_6px_0px_0px_#000]"
            >
              <span>LAUNCH LIVE TRAFFIC STREAM</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              onClick={() => {
                soundFx.playClick();
                onNavigate('detection');
              }}
              className="btn-neo-secondary px-6 py-3.5 text-xs uppercase flex items-center gap-2 tracking-wider shadow-[4px_4px_0px_0px_#000]"
            >
              <Cpu className="w-4 h-4" />
              <span>TEST BENCH BENCHMARKS</span>
            </button>

            <button
              onClick={handleSimulateAttack}
              className="bg-[#b7c6c2] text-black hover:bg-white px-5 py-3.5 text-xs font-cabinet font-extrabold rounded-xl border-2 border-black shadow-[4px_4px_0px_0px_#000] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0px_0px_#000] transition-all flex items-center gap-2"
            >
              <Zap className="w-4 h-4 fill-black" />
              <span>+ SIMULATE ATTACK SURGE</span>
            </button>
          </div>
        </div>
      </div>

      {/* The Exact 3 Top Metric Cards from Screenshot */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Card 1: Sage (#b7c6c2) - Inspected Flows */}
        <div className="bg-[#b7c6c2] text-black border-2 border-black rounded-2xl p-6 shadow-[6px_6px_0px_0px_#000] relative transition-transform hover:-translate-y-1">
          <div className="flex justify-between items-start">
            <span className="font-satoshi font-bold text-xs uppercase tracking-wider text-black/70">
              INSPECTED FLOWS
            </span>
            <span className="bg-white text-black font-cabinet font-extrabold text-[10px] px-2 py-0.5 rounded-full border-2 border-black shadow-[1px_1px_0px_0px_#000]">
              100% WIRE-SPEED
            </span>
          </div>
          <div className="mt-3 font-cabinet font-extrabold text-4xl sm:text-5xl text-black tracking-tight">
            {stats?.total_traffic ? stats.total_traffic.toLocaleString() : '54,820'}
          </div>
          <div className="mt-3 pt-3 border-t-2 border-black/10 flex items-center justify-between text-xs font-bold text-black/80">
            <span>Real-Time Ingestion</span>
            <span className="font-mono text-black">~1.4ms Latency</span>
          </div>
        </div>

        {/* Card 2: Yellow (#ffe17c) - Attacks Blocked */}
        <div className="bg-[#ffe17c] text-black border-2 border-black rounded-2xl p-6 shadow-[6px_6px_0px_0px_#000] relative transition-transform hover:-translate-y-1">
          <div className="flex justify-between items-start">
            <span className="font-satoshi font-bold text-xs uppercase tracking-wider text-black/70">
              ATTACKS BLOCKED
            </span>
            <span className="bg-black text-[#ffe17c] font-cabinet font-extrabold text-[10px] px-2 py-0.5 rounded-full border-2 border-black shadow-[1px_1px_0px_0px_#000]">
              RF DETECTED
            </span>
          </div>
          <div className="mt-3 font-cabinet font-extrabold text-4xl sm:text-5xl text-black tracking-tight">
            {stats?.attacks_detected ? stats.attacks_detected.toLocaleString() : '14,912'}
          </div>
          <div className="mt-3 pt-3 border-t-2 border-black/10 flex items-center justify-between text-xs font-bold text-black/80">
            <span>Accuracy Precision</span>
            <span className="font-mono text-black font-extrabold">96.68% Benchmark</span>
          </div>
        </div>

        {/* Card 3: Charcoal (#171e19) - Threat Gauge */}
        <div className="bg-[#171e19] text-white border-2 border-black rounded-2xl p-6 shadow-[6px_6px_0px_0px_#000] relative transition-transform hover:-translate-y-1">
          <div className="flex justify-between items-start">
            <span className="font-satoshi font-bold text-xs uppercase tracking-wider text-[#b7c6c2]">
              THREAT GAUGE
            </span>
            <span className="bg-[#ef4444] text-white font-cabinet font-extrabold text-[10px] px-2 py-0.5 rounded-full border-2 border-black shadow-[1px_1px_0px_0px_#000] animate-pulse">
              CRITICAL SURGE
            </span>
          </div>
          <div className="mt-3 font-cabinet font-extrabold text-4xl sm:text-5xl text-[#ffe17c] tracking-tight">
            84%
          </div>
          <div className="mt-3 pt-3 border-t-2 border-gray-800 flex items-center justify-between text-xs font-bold text-[#b7c6c2]">
            <span>Active DEFCON</span>
            <span className="text-[#ffe17c] font-mono">DEFCON 2 ELEVATED</span>
          </div>
        </div>
      </div>

      {/* The Exact Mockup Browser Window from Demo UI */}
      <div className="border-2 border-black bg-[#171e19] p-4 sm:p-6 rounded-3xl shadow-[10px_10px_0px_0px_#000] text-white">
        {/* Window Chrome Header */}
        <div className="flex flex-wrap items-center justify-between pb-4 mb-4 border-b-2 border-gray-800 gap-3">
          <div className="flex items-center gap-2">
            <span className="w-3.5 h-3.5 rounded-full bg-[#ef4444] border-2 border-black" />
            <span className="w-3.5 h-3.5 rounded-full bg-[#ffe17c] border-2 border-black" />
            <span className="w-3.5 h-3.5 rounded-full bg-[#10b981] border-2 border-black" />
          </div>

          <div className="px-4 py-1.5 rounded-full bg-black border border-gray-700 text-[#b7c6c2] text-xs font-mono">
            https://nexus-soc.local/live-defense
          </div>

          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping" />
            <span className="font-cabinet font-extrabold text-xs text-[#ffe17c] uppercase">
              DEFCON 2 ACTIVE
            </span>
          </div>
        </div>

        {/* Live Anomaly Stream Card (White with 2px borders and hard shadows) */}
        <div className="bg-white text-black border-2 border-black rounded-2xl p-5 sm:p-6 shadow-[6px_6px_0px_0px_#000] space-y-4">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 pb-3 border-b-2 border-black">
            <div>
              <h3 className="font-cabinet font-extrabold text-lg text-black tracking-tight uppercase flex items-center gap-2">
                <Radio className="w-5 h-5 text-red-600 animate-pulse" />
                LIVE ANOMALY STREAM (NSL-KDD CLASSIFIER)
              </h3>
              <p className="font-satoshi text-xs text-black/60 font-medium">
                Live packets sniffed directly from active network hardware & inspected by 20-feature Random Forest model
              </p>
            </div>

            <button
              onClick={handleSimulateAttack}
              className="bg-black text-[#ffe17c] hover:bg-[#171e19] px-4 py-2 text-xs font-cabinet font-extrabold rounded-xl border-2 border-black shadow-[3px_3px_0px_0px_#000] hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-[2px_2px_0px_0px_#000] active:translate-x-[3px] active:translate-y-[3px] active:shadow-none transition-all flex items-center gap-1.5"
            >
              <Zap className="w-3.5 h-3.5 fill-[#ffe17c]" />
              <span>+ SIMULATE ATTACK</span>
            </button>
          </div>

          {/* Real Hardware Sniffer Indicator Banner */}
          <div className="bg-[#171e19] text-white p-3.5 rounded-xl border-2 border-black flex flex-wrap items-center justify-between text-xs font-mono gap-3 shadow-[3px_3px_0px_0px_#000]">
            <div className="flex items-center gap-2.5">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping" />
              <span className="font-cabinet font-extrabold uppercase text-[#ffe17c]">ACTIVE HARDWARE ADAPTER:</span>
              <span className="bg-white text-black px-2 py-0.5 rounded font-cabinet font-black border border-black text-xs">
                {hardware?.active_adapter || 'Wi-Fi'}
              </span>
              <span className="text-emerald-400 font-extrabold">({hardware?.local_ip || '10.1.9.35'})</span>
            </div>
            <div className="flex items-center gap-3 text-white/90 text-xs">
              <span>Mode: <strong className="text-[#ffe17c]">100% REAL WIRE CAPTURE</strong></span>
              <span>Active Sockets: <strong className="text-white">{hardware?.active_wan_connections || 32}</strong></span>
              <span>Driver: <strong className="text-emerald-400">Npcap Live Sniffer</strong></span>
            </div>
          </div>

          {/* Packet Rows Table */}
          <div className="space-y-2.5 overflow-x-auto">
            {displayPackets.length === 0 ? (
              <div className="py-8 text-center text-black/60 font-satoshi text-xs font-bold border-2 border-dashed border-black/30 rounded-xl">
                Sniffing packets from {hardware?.active_adapter || 'Wi-Fi'} adapter... Browse any site in Chrome to see live flows!
              </div>
            ) : (
              displayPackets.map((pkt) => {
                const isLocal = pkt.src_ip === (hardware?.local_ip || '10.1.9.35');
                return (
                  <div
                    key={pkt.id}
                    className="flex items-center justify-between p-3.5 rounded-xl border-2 border-black bg-[#fdfbf7] hover:bg-[#ffe17c]/20 transition-colors gap-3 min-w-[620px]"
                  >
                    <div className="flex items-center gap-2.5">
                      <span
                        className={`font-cabinet font-extrabold text-[11px] px-2.5 py-1 rounded-md border-2 border-black shadow-[1px_1px_0px_0px_#000] ${pkt.badgeBg} ${pkt.badgeText}`}
                      >
                        {pkt.badge}
                      </span>
                      <span className="px-2 py-0.5 rounded text-[10px] font-cabinet font-bold bg-[#b7c6c2] border border-black text-black">
                        {pkt.process}
                      </span>
                    </div>

                    <div className="flex items-center gap-1.5 font-mono text-xs">
                      <span className={`font-bold ${isLocal ? 'text-blue-700 bg-blue-100 px-1.5 py-0.5 rounded border border-blue-300' : 'text-black'}`}>
                        {pkt.src_ip}:{pkt.src_port}
                      </span>
                      <span className="text-black/50 font-bold">→</span>
                      <span className="font-bold text-slate-800">
                        {pkt.dst_ip}:{pkt.dst_port}
                      </span>
                    </div>

                    <div className="flex-1 px-3">
                      <span className="font-cabinet font-extrabold text-xs text-black">
                        {pkt.label}
                      </span>
                      <span className="text-black/50 text-[11px] ml-1.5 font-mono">
                        ({pkt.protocol})
                      </span>
                    </div>

                    <div className="flex items-center gap-3">
                      <span className="font-mono text-xs font-extrabold text-black bg-white px-2 py-0.5 rounded border border-black">
                        {pkt.confidence}
                      </span>
                      <span className="text-[11px] font-satoshi text-black/60 font-bold">
                        {pkt.time}
                      </span>
                    </div>
                  </div>
                );
              })
            )}
          </div>

          {/* Mockup Card Footer */}
          <div className="pt-3 border-t-2 border-black flex flex-col sm:flex-row items-start sm:items-center justify-between text-xs font-bold gap-3">
            <div className="flex items-center gap-2">
              <span className="text-black/60 font-cabinet uppercase">Active Model:</span>
              <span className="bg-black text-[#ffe17c] px-2.5 py-1 rounded-md font-cabinet font-extrabold border-2 border-black">
                Random Forest (Best)
              </span>
              <span className="bg-[#b7c6c2] text-black px-2 py-1 rounded-md font-mono text-[11px] border border-black">
                Trees: 100 // Depth: Auto
              </span>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => {
                  soundFx.playClick();
                  onNavigate('traffic');
                }}
                className="bg-white text-black hover:bg-slate-100 px-3.5 py-1.5 rounded-lg border-2 border-black shadow-[2px_2px_0px_0px_#000] hover:translate-x-[1px] hover:translate-y-[1px] transition-all font-cabinet font-extrabold uppercase text-xs flex items-center gap-1.5"
              >
                <span>Full Traffic Stream</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>

              <button
                onClick={() => {
                  soundFx.playClick();
                  onNavigate('detection');
                }}
                className="bg-[#ffe17c] text-black hover:bg-yellow-300 px-3.5 py-1.5 rounded-lg border-2 border-black shadow-[2px_2px_0px_0px_#000] hover:translate-x-[1px] hover:translate-y-[1px] transition-all font-cabinet font-extrabold uppercase text-xs flex items-center gap-1.5"
              >
                <span>Test Bench Benchmarks</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Analytics & Protocol Charts with Neo-Brutalist Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Layer 4 Protocol Distribution */}
        <div className="lg:col-span-2">
          <CyberCard
            title="Layer 4 Protocol Distribution"
            eyebrow="NETWORK PROFILES"
            variant="white"
            shadow="lg"
            icon={<BarChart3 className="w-4 h-4" />}
          >
            <div className="h-64 w-full mt-2">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={protocolData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <XAxis dataKey="name" stroke="#000000" fontSize={12} tickLine={false} />
                  <YAxis stroke="#000000" fontSize={12} tickLine={false} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#ffffff',
                      border: '2px solid #000000',
                      borderRadius: '8px',
                      boxShadow: '4px 4px 0px 0px #000000',
                      fontWeight: 'bold',
                      fontSize: '12px'
                    }}
                  />
                  <Bar dataKey="count" name="Observed Flows" radius={[4, 4, 0, 0]}>
                    {protocolData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} stroke="#000000" strokeWidth={2} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CyberCard>
        </div>

        {/* Traffic Composition */}
        <CyberCard
          title="Traffic Composition"
          eyebrow="ATTACK VS BENIGN"
          variant="sage"
          shadow="lg"
          icon={<ShieldAlert className="w-4 h-4" />}
        >
          <div className="h-48 w-full flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={attackPieData}
                  cx="50%"
                  cy="50%"
                  innerRadius={45}
                  outerRadius={70}
                  paddingAngle={4}
                  dataKey="value"
                  stroke="#000000"
                  strokeWidth={2}
                >
                  {attackPieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#ffffff',
                    border: '2px solid #000000',
                    borderRadius: '8px',
                    boxShadow: '3px 3px 0px 0px #000000',
                    fontSize: '11px',
                    fontWeight: 'bold'
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="grid grid-cols-2 gap-2 text-xs pt-3 border-t-2 border-black/20 font-bold">
            {attackPieData.map((item) => (
              <div key={item.name} className="flex items-center gap-1.5 truncate">
                <span className="w-3 h-3 rounded border border-black shrink-0" style={{ backgroundColor: item.color }} />
                <span className="truncate">{item.name}</span>
              </div>
            ))}
          </div>
        </CyberCard>
      </div>

      {/* NSL-KDD Model Architecture Specification Card */}
      <CyberCard
        title="Trained Model Engine Specification"
        eyebrow="NSL-KDD BENCHMARK MATRIX"
        variant="yellow"
        shadow="lg"
        icon={<Cpu className="w-4 h-4" />}
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-xs">
          <div className="bg-white p-4 rounded-xl border-2 border-black shadow-[3px_3px_0px_0px_#000]">
            <span className="text-black/60 font-cabinet font-extrabold uppercase">Primary Active Model</span>
            <div className="text-base font-cabinet font-extrabold text-black mt-1">Random Forest Classifier</div>
            <span className="inline-block mt-2 bg-black text-[#ffe17c] px-2 py-0.5 rounded text-[10px] font-cabinet font-extrabold">
              Accuracy: 96.68%
            </span>
          </div>

          <div className="bg-white p-4 rounded-xl border-2 border-black shadow-[3px_3px_0px_0px_#000]">
            <span className="text-black/60 font-cabinet font-extrabold uppercase">Secondary Test Bench</span>
            <div className="text-base font-cabinet font-extrabold text-black mt-1">Decision Tree Classifier</div>
            <span className="inline-block mt-2 bg-[#b7c6c2] text-black px-2 py-0.5 rounded text-[10px] font-cabinet font-extrabold border border-black">
              Accuracy: 95.88%
            </span>
          </div>

          <div className="bg-white p-4 rounded-xl border-2 border-black shadow-[3px_3px_0px_0px_#000]">
            <span className="text-black/60 font-cabinet font-extrabold uppercase">Input Vector Dimensions</span>
            <div className="text-base font-cabinet font-extrabold text-black mt-1">20 Discriminative Features</div>
            <span className="inline-block mt-2 bg-emerald-400 text-black px-2 py-0.5 rounded text-[10px] font-cabinet font-extrabold border border-black">
              Scaled & Encoded
            </span>
          </div>

          <div className="bg-white p-4 rounded-xl border-2 border-black shadow-[3px_3px_0px_0px_#000]">
            <span className="text-black/60 font-cabinet font-extrabold uppercase">Inference Latency</span>
            <div className="text-base font-cabinet font-extrabold text-black mt-1 font-mono">~1.4 ms / packet</div>
            <span className="inline-block mt-2 bg-black text-white px-2 py-0.5 rounded text-[10px] font-cabinet font-extrabold">
              Real-time Ingestion
            </span>
          </div>
        </div>
      </CyberCard>
    </div>
  );
};
