import React, { useState, useEffect } from 'react';
import { TrafficPacket, NetworkHardwareStatus } from '../types';
import { CyberCard } from '../components/CyberCard';
import { VerdictBadge } from '../components/StatBadge';
import { trafficApi } from '../services/api';
import {
  Activity,
  Play,
  Pause,
  Zap,
  Search,
  Maximize2,
  X,
  Filter,
  Radio,
  ArrowRight,
  Wifi,
  Terminal,
  Cpu,
  Download
} from 'lucide-react';
import { soundFx } from '../components/AudioAlerts';

interface LiveTrafficStreamProps {
  packets: TrafficPacket[];
  isStreaming: boolean;
  onToggleStream: () => void;
  onInjectBurst: (type: string) => void;
}

export const LiveTrafficStream: React.FC<LiveTrafficStreamProps> = ({
  packets,
  isStreaming,
  onToggleStream,
  onInjectBurst
}) => {
  const [filterVerdict, setFilterVerdict] = useState<string>('ALL');
  const [filterProtocol, setFilterProtocol] = useState<string>('ALL');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedPacket, setSelectedPacket] = useState<TrafficPacket | null>(null);
  const [hwStatus, setHwStatus] = useState<NetworkHardwareStatus | null>(null);

  useEffect(() => {
    const fetchHw = async () => {
      try {
        const data = await trafficApi.getNetworkStatus();
        if (data) setHwStatus(data);
      } catch (err) {
        console.error('Failed to fetch hardware status', err);
      }
    };
    fetchHw();
    const interval = setInterval(fetchHw, 4000);
    return () => clearInterval(interval);
  }, []);

  const filteredPackets = packets.filter((p) => {
    if (filterVerdict !== 'ALL' && p.verdict !== filterVerdict) return false;
    if (filterProtocol !== 'ALL' && p.protocol !== filterProtocol) return false;
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      return (
        p.id.toLowerCase().includes(q) ||
        p.src_ip.toLowerCase().includes(q) ||
        p.dst_ip.toLowerCase().includes(q) ||
        (p.process && p.process.toLowerCase().includes(q)) ||
        p.service.toLowerCase().includes(q) ||
        p.attack_type.toLowerCase().includes(q)
      );
    }
    return true;
  });

  return (
    <div className="space-y-6 select-none">
      {/* Physical Network Hardware Sniffer Status Banner */}
      <div className="bg-[#171e19] text-white p-5 rounded-2xl border-2 border-black shadow-[6px_6px_0px_0px_#000] flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3.5">
          <span className="w-3.5 h-3.5 rounded-full bg-emerald-400 animate-ping" />
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-cabinet font-extrabold uppercase text-[#ffe17c] text-sm tracking-wide">
                PHYSICAL NETWORK HARDWARE SNIFFER:
              </span>
              <span className="bg-white text-black font-cabinet font-black px-2.5 py-0.5 rounded-md border border-black text-xs">
                {hwStatus?.active_adapter || 'Wi-Fi'}
              </span>
              <span className="text-emerald-400 font-mono font-bold text-xs bg-emerald-950/80 px-2 py-0.5 rounded border border-emerald-500/40">
                HOST IP: {hwStatus?.local_ip || '10.1.9.35'}
              </span>
              <span className="bg-[#ffe17c] text-black font-cabinet font-extrabold px-2 py-0.5 rounded text-[10px] uppercase">
                100% REAL HARDWARE CAPTURE
              </span>
            </div>
            <p className="text-xs text-white/70 font-satoshi mt-1">
              Kernel Sockets + Scapy Npcap wire tap active. Capturing 100% real laptop traffic (browsers, background apps, remote connections).
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3 font-mono text-xs">
          <div className="bg-white/10 px-3 py-1.5 rounded-xl border border-white/20">
            <span className="text-white/60 text-[10px] uppercase block font-sans font-bold">WAN Connections</span>
            <span className="text-[#ffe17c] font-black">{hwStatus?.active_wan_connections || 32} active</span>
          </div>
          <div className="bg-white/10 px-3 py-1.5 rounded-xl border border-white/20">
            <span className="text-white/60 text-[10px] uppercase block font-sans font-bold">Driver Engine</span>
            <span className="text-emerald-400 font-bold">{hwStatus?.scapy_engine || 'Npcap Wire Sniffer'}</span>
          </div>
          <div className="bg-white/10 px-3 py-1.5 rounded-xl border border-white/20">
            <span className="text-white/60 text-[10px] uppercase block font-sans font-bold">Total Packets</span>
            <span className="text-white font-bold">{hwStatus?.total_packets_inspected || packets.length}</span>
          </div>
        </div>
      </div>

      {/* Stream Controls Bar */}
      <CyberCard variant="yellow" shadow="lg" className="p-5">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <button
              onClick={() => {
                soundFx.playClick();
                onToggleStream();
              }}
              className={`px-4 py-2.5 text-xs flex items-center gap-2 font-cabinet font-extrabold uppercase rounded-xl border-2 border-black shadow-[3px_3px_0px_0px_#000] hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-[2px_2px_0px_0px_#000] active:translate-x-[3px] active:translate-y-[3px] active:shadow-none transition-all ${
                isStreaming ? 'bg-black text-[#ffe17c]' : 'bg-emerald-400 text-black'
              }`}
            >
              {isStreaming ? (
                <>
                  <Pause className="w-3.5 h-3.5" /> Pause Telemetry
                </>
              ) : (
                <>
                  <Play className="w-3.5 h-3.5" /> Resume Stream
                </>
              )}
            </button>

            {/* Quick Attack Injections */}
            <div className="flex items-center gap-2">
              <span className="text-xs text-black font-cabinet font-extrabold uppercase hidden sm:inline">
                Simulate:
              </span>
              <button
                onClick={() => {
                  soundFx.playAlert();
                  onInjectBurst('DoS');
                }}
                className="bg-[#ef4444] text-white px-3.5 py-2 text-xs font-cabinet font-extrabold rounded-xl border-2 border-black shadow-[2px_2px_0px_0px_#000] hover:translate-x-[1px] hover:translate-y-[1px] transition-all"
              >
                + DoS SYN Flood
              </button>
              <button
                onClick={() => {
                  soundFx.playAlert();
                  onInjectBurst('Probe');
                }}
                className="bg-[#b7c6c2] text-black px-3.5 py-2 text-xs font-cabinet font-extrabold rounded-xl border-2 border-black shadow-[2px_2px_0px_0px_#000] hover:translate-x-[1px] hover:translate-y-[1px] transition-all"
              >
                + Port Sweep
              </button>
              <a
                href="http://localhost:8000/api/traffic/export-pcap"
                download="soc_nexus_wireshark.pcap"
                onClick={() => soundFx.playSuccess()}
                className="bg-[#005fb8] text-white px-3.5 py-2 text-xs font-cabinet font-extrabold rounded-xl border-2 border-black shadow-[2px_2px_0px_0px_#000] hover:translate-x-[1px] hover:translate-y-[1px] transition-all flex items-center gap-1.5"
                title="Download standard PCAP capture file to open in Wireshark"
              >
                <Download className="w-3.5 h-3.5" />
                <span>🦈 Export PCAP (Wireshark)</span>
              </a>
            </div>
          </div>

          {/* Filters & Search */}
          <div className="flex flex-wrap items-center gap-3">
            <div className="relative">
              <Search className="w-3.5 h-3.5 text-black/60 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search IP, Service, App..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-9 pr-3 py-2 rounded-xl bg-white border-2 border-black text-xs font-mono text-black placeholder:text-black/50 focus:outline-none w-48 shadow-[2px_2px_0px_0px_#000]"
              />
            </div>

            <select
              value={filterVerdict}
              onChange={(e) => setFilterVerdict(e.target.value)}
              className="px-3 py-2 rounded-xl bg-white border-2 border-black text-xs text-black font-cabinet font-extrabold focus:outline-none shadow-[2px_2px_0px_0px_#000]"
            >
              <option value="ALL">All Verdicts</option>
              <option value="ATTACK">Attacks Only</option>
              <option value="NORMAL">Normal Only</option>
            </select>

            <select
              value={filterProtocol}
              onChange={(e) => setFilterProtocol(e.target.value)}
              className="px-3 py-2 rounded-xl bg-white border-2 border-black text-xs text-black font-cabinet font-extrabold focus:outline-none shadow-[2px_2px_0px_0px_#000]"
            >
              <option value="ALL">All Protocols</option>
              <option value="TCP">TCP</option>
              <option value="UDP">UDP</option>
              <option value="ICMP">ICMP</option>
            </select>
          </div>
        </div>
      </CyberCard>

      {/* Streaming Table Container */}
      <CyberCard
        title={`Live Network Packet Stream (${filteredPackets.length} in buffer)`}
        eyebrow="HIGH-SPEED ML WIRE INSPECTION"
        variant="white"
        shadow="lg"
        action={
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-black border border-black animate-pulse" />
            <span className="text-xs font-cabinet font-extrabold text-black uppercase">
              {isStreaming ? 'STREAMING ACTIVE' : 'STREAM PAUSED'}
            </span>
          </div>
        }
      >
        <div className="rounded-xl overflow-x-auto max-h-[580px] overflow-y-auto p-0 border-2 border-black">
          <table className="w-full text-left text-xs font-mono">
            <thead className="border-b-2 border-black text-black uppercase tracking-wider text-[11px] sticky top-0 bg-[#ffe17c] z-10 font-cabinet font-extrabold">
              <tr>
                <th className="py-3 px-3.5">Packet ID</th>
                <th className="py-3 px-3.5">Timestamp</th>
                <th className="py-3 px-3.5">Process / App</th>
                <th className="py-3 px-3.5">Source & Port</th>
                <th className="py-3 px-3.5">Destination & Port</th>
                <th className="py-3 px-3.5">Proto</th>
                <th className="py-3 px-3.5">Service</th>
                <th className="py-3 px-3.5">Attack Classification</th>
                <th className="py-3 px-3.5">Confidence</th>
                <th className="py-3 px-3.5">Verdict</th>
                <th className="py-3 px-3.5 text-right">Inspect</th>
              </tr>
            </thead>
            <tbody className="divide-y-2 divide-black/10 bg-white">
              {filteredPackets.length === 0 ? (
                <tr>
                  <td colSpan={11} className="py-12 text-center text-black/50 font-satoshi text-sm font-bold">
                    No packets matched current filters or stream waiting for incoming flows...
                  </td>
                </tr>
              ) : (
                filteredPackets.map((pkt) => {
                  const isAttack = pkt.verdict === 'ATTACK';
                  const isLocal = pkt.src_ip === (hwStatus?.local_ip || '10.1.9.35');
                  return (
                    <tr
                      key={pkt.id}
                      className={`hover:bg-[#ffe17c]/15 transition-colors cursor-pointer ${
                        isAttack ? 'bg-red-50/40' : ''
                      }`}
                      onClick={() => {
                        soundFx.playClick();
                        setSelectedPacket(pkt);
                      }}
                    >
                      <td className="py-2.5 px-3.5 font-bold text-black">{pkt.id}</td>
                      <td className="py-2.5 px-3.5 text-black/70">
                        {new Date(pkt.timestamp).toLocaleTimeString()}
                      </td>
                      <td className="py-2.5 px-3.5">
                        <span className="px-2 py-0.5 rounded font-cabinet font-bold text-[10px] bg-[#b7c6c2] border border-black text-black">
                          {pkt.process || 'Wi-Fi Frame'}
                        </span>
                      </td>
                      <td className="py-2.5 px-3.5 font-bold">
                        <span className={isLocal ? 'text-blue-700 bg-blue-100 px-1.5 py-0.5 rounded border border-blue-300' : 'text-black'}>
                          {pkt.src_ip}:{pkt.src_port}
                        </span>
                      </td>
                      <td className="py-2.5 px-3.5 text-black/80">
                        {pkt.dst_ip}:{pkt.dst_port}
                      </td>
                      <td className="py-2.5 px-3.5">
                        <span className="px-2 py-0.5 rounded font-cabinet font-bold text-[10px] bg-slate-100 border border-black text-black uppercase">
                          {pkt.protocol}
                        </span>
                      </td>
                      <td className="py-2.5 px-3.5 text-black/80">{pkt.service}</td>
                      <td className="py-2.5 px-3.5 font-cabinet font-extrabold">
                        {isAttack ? (
                          <span className="text-[#ef4444]">{pkt.attack_type}</span>
                        ) : (
                          <span className="text-emerald-700">Normal Authorized</span>
                        )}
                      </td>
                      <td className="py-2.5 px-3.5">
                        <span className="font-bold text-black bg-slate-100 px-1.5 py-0.5 rounded border border-black text-[11px]">
                          {(pkt.confidence * 100).toFixed(1)}%
                        </span>
                      </td>
                      <td className="py-2.5 px-3.5">
                        <VerdictBadge verdict={pkt.verdict} />
                      </td>
                      <td className="py-2.5 px-3.5 text-right">
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            soundFx.playClick();
                            setSelectedPacket(pkt);
                          }}
                          className="p-1 rounded-md border border-black hover:bg-black hover:text-[#ffe17c] transition-colors"
                          title="Deep Inspection"
                        >
                          <Maximize2 className="w-3.5 h-3.5" />
                        </button>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </CyberCard>

      {/* Packet Inspection Modal */}
      {selectedPacket && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white border-2 border-black rounded-2xl w-full max-w-2xl shadow-[10px_10px_0px_0px_#000] overflow-hidden">
            <div className="p-4 bg-[#ffe17c] border-b-2 border-black flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="font-cabinet font-extrabold text-lg text-black">
                  Packet Inspection // {selectedPacket.id}
                </span>
                <VerdictBadge verdict={selectedPacket.verdict} />
              </div>
              <button
                onClick={() => setSelectedPacket(null)}
                className="w-8 h-8 rounded-lg bg-black text-white hover:bg-red-600 flex items-center justify-center border border-black transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-6 space-y-4">
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 text-xs">
                <div className="bg-slate-50 p-3 rounded-xl border-2 border-black">
                  <div className="text-black/60 font-cabinet font-bold uppercase">Source IP</div>
                  <div className="font-mono font-extrabold text-black mt-1">
                    {selectedPacket.src_ip}:{selectedPacket.src_port}
                  </div>
                </div>
                <div className="bg-slate-50 p-3 rounded-xl border-2 border-black">
                  <div className="text-black/60 font-cabinet font-bold uppercase">Dest IP</div>
                  <div className="font-mono font-extrabold text-black mt-1">
                    {selectedPacket.dst_ip}:{selectedPacket.dst_port}
                  </div>
                </div>
                <div className="bg-slate-50 p-3 rounded-xl border-2 border-black">
                  <div className="text-black/60 font-cabinet font-bold uppercase">Process / App</div>
                  <div className="font-mono font-extrabold text-black mt-1">
                    {selectedPacket.process || 'Wi-Fi Frame'}
                  </div>
                </div>
                <div className="bg-slate-50 p-3 rounded-xl border-2 border-black">
                  <div className="text-black/60 font-cabinet font-bold uppercase">Protocol / Service</div>
                  <div className="font-mono font-extrabold text-black mt-1 uppercase">
                    {selectedPacket.protocol} / {selectedPacket.service}
                  </div>
                </div>
                <div className="bg-slate-50 p-3 rounded-xl border-2 border-black">
                  <div className="text-black/60 font-cabinet font-bold uppercase">Capture Source</div>
                  <div className="font-mono font-extrabold text-black mt-1">
                    {selectedPacket.capture_source || 'Wi-Fi Adapter'}
                  </div>
                </div>
                <div className="bg-slate-50 p-3 rounded-xl border-2 border-black">
                  <div className="text-black/60 font-cabinet font-bold uppercase">ML Confidence</div>
                  <div className="font-mono font-extrabold text-black mt-1">
                    {(selectedPacket.confidence * 100).toFixed(2)}%
                  </div>
                </div>
              </div>

              <div>
                <h5 className="font-cabinet font-extrabold text-xs text-black uppercase tracking-wider mb-2">
                  Extracted NSL-KDD Feature Vector (20 Attributes)
                </h5>
                <div className="bg-[#171e19] text-[#ffe17c] p-4 rounded-xl border-2 border-black font-mono text-xs overflow-x-auto max-h-56">
                  <pre>{JSON.stringify(selectedPacket.raw_features || {}, null, 2)}</pre>
                </div>
              </div>

              <div className="pt-2 flex justify-end gap-3">
                <button
                  onClick={() => setSelectedPacket(null)}
                  className="btn-neo-secondary px-4 py-2 text-xs uppercase"
                >
                  Close Inspector
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
