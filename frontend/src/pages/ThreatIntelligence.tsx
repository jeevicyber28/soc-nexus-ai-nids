import React, { useState } from 'react';
import { ThreatIntel } from '../types';
import { CyberCard } from '../components/CyberCard';
import { socApi } from '../services/api';
import {
  Radar,
  Search,
  ShieldAlert,
  ShieldCheck,
  Zap
} from 'lucide-react';
import { soundFx } from '../components/AudioAlerts';

export const ThreatIntelligence: React.FC = () => {
  const [query, setQuery] = useState('185.220.101.17');
  const [intel, setIntel] = useState<ThreatIntel | null>({
    indicator: '185.220.101.17',
    type: 'IP Address (IPv4)',
    verdict: 'Malicious',
    score: '68/72 Malicious Engines',
    confidence: 98,
    owner: 'Tor Exit Node Network / Zwiebelfreunde',
    country: 'Netherlands (NL)',
    asn: 'AS208294',
    threat_actor: 'APT29 / Cozy Bear Affiliate',
    tags: ['cobalt-strike', 'c2-beacon', 'tor-exit', 'botnet-relay'],
    last_analysis: 'Today, 08:30 UTC'
  });
  const [loading, setLoading] = useState(false);

  const sampleIOCs = [
    { label: 'C2 IP (185.220.101.17)', value: '185.220.101.17' },
    { label: 'SYN Flood IP (45.154.255.89)', value: '45.154.255.89' },
    { label: 'Stager Hash (4a7d1e...)', value: '4a7d1ed414474e4033ac29ccb8653d9b' },
    { label: 'C2 Domain (cdn-sync...)', value: 'cdn-sync-updates.example' }
  ];

  const handleSearch = async (target?: string) => {
    const val = target || query;
    if (!val) return;
    soundFx.playClick();
    setLoading(true);
    try {
      const res = await socApi.lookupThreat(val);
      setIntel(res);
      if (res.verdict === 'Malicious') soundFx.playAlert();
      else soundFx.playSuccess();
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* 3D Search Card */}
      <CyberCard
        title="VirusTotal & Threat Intelligence Hub"
        eyebrow="GLOBAL THREAT RADAR"
      >
        <div className="space-y-4">
          <div className="flex flex-wrap items-center gap-3">
            <div className="relative flex-1 min-w-[280px]">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Enter IP Address, Domain, or SHA-256 File Hash..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs font-mono text-slate-900 focus:outline-none focus:border-blue-500 focus:bg-white"
              />
            </div>
            <button
              onClick={() => handleSearch()}
              disabled={loading}
              className="btn-3d btn-3d-primary px-6 py-2.5 text-xs font-bold shadow-md"
            >
              {loading ? 'Querying Intel...' : 'Scan Indicator'}
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-slate-100 text-xs font-mono">
            <span className="text-[10px] text-slate-500 uppercase font-sans font-bold">Incident Indicators:</span>
            {sampleIOCs.map((ioc) => (
              <button
                key={ioc.value}
                onClick={() => {
                  setQuery(ioc.value);
                  handleSearch(ioc.value);
                }}
                className="btn-3d btn-3d-secondary px-3 py-1 text-xs text-slate-700 font-semibold"
              >
                {ioc.label}
              </button>
            ))}
          </div>
        </div>
      </CyberCard>

      {/* Results View */}
      {intel && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <CyberCard
            title={`Indicator: ${intel.indicator}`}
            eyebrow="REPUTATION REPORT"
            glow={intel.verdict === 'Malicious' ? 'red' : 'emerald'}
            className="lg:col-span-2"
          >
            <div className="space-y-5 text-xs">
              <div className="flex items-center justify-between p-4 rounded-xl bg-slate-50 border border-slate-200">
                <div className="flex items-center gap-4">
                  <div
                    className={`sphere-3d p-3 border ${
                      intel.verdict === 'Malicious'
                        ? 'bg-red-50 border-red-200 text-red-600'
                        : 'bg-emerald-50 border-emerald-200 text-emerald-600'
                    }`}
                  >
                    {intel.verdict === 'Malicious' ? <ShieldAlert className="w-8 h-8" /> : <ShieldCheck className="w-8 h-8" />}
                  </div>
                  <div>
                    <div className="text-[10px] font-bold text-slate-400 uppercase">Detection Ratio</div>
                    <div className="text-xl font-extrabold text-slate-900 tracking-tight mt-0.5">{intel.score}</div>
                    <div className="text-xs text-red-600 font-bold mt-0.5">{intel.verdict} Threat Signature</div>
                  </div>
                </div>

                <div className="text-right">
                  <div className="text-[10px] font-bold text-slate-400 uppercase">Confidence Score</div>
                  <div className="text-2xl font-extrabold text-blue-700 font-mono mt-0.5">{intel.confidence}%</div>
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 font-mono">
                <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                  <span className="text-[10px] text-slate-500 uppercase font-sans font-bold">Target Type</span>
                  <div className="font-bold text-slate-800 mt-1">{intel.type}</div>
                </div>
                <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                  <span className="text-[10px] text-slate-500 uppercase font-sans font-bold">Origin Location</span>
                  <div className="font-bold text-slate-800 mt-1">{intel.country}</div>
                </div>
                <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                  <span className="text-[10px] text-slate-500 uppercase font-sans font-bold">Autonomous System</span>
                  <div className="font-bold text-slate-800 mt-1">{intel.asn}</div>
                </div>
                <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 col-span-2">
                  <span className="text-[10px] text-slate-500 uppercase font-sans font-bold">Registrant / Network Owner</span>
                  <div className="font-bold text-slate-800 mt-1">{intel.owner}</div>
                </div>
                <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                  <span className="text-[10px] text-slate-500 uppercase font-sans font-bold">Threat Actor</span>
                  <div className="font-bold text-red-700 mt-1">{intel.threat_actor}</div>
                </div>
              </div>

              <div>
                <span className="text-[11px] text-slate-500 font-bold uppercase">Associated Threat Labels</span>
                <div className="flex flex-wrap gap-2 mt-2">
                  {intel.tags.map((t) => (
                    <span
                      key={t}
                      className="badge-3d px-3 py-1 bg-red-50 border border-red-200 text-red-700 text-xs font-bold"
                    >
                      #{t}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </CyberCard>

          <CyberCard title="Automated Defense Action" eyebrow="IOC MITIGATION">
            <div className="space-y-4 text-xs">
              <p className="text-slate-600 leading-relaxed">
                Immediately propagate perimeter firewall drop policies to prevent outbound command-and-control communication.
              </p>

              <button
                onClick={() => {
                  soundFx.playAlert();
                  alert(`Firewall block rule deployed for indicator: ${intel.indicator}`);
                }}
                className="btn-3d btn-3d-danger w-full py-3 text-xs font-bold flex items-center justify-center gap-2 shadow-md"
              >
                <Zap className="w-4 h-4 text-white" />
                Block Indicator on Perimeter
              </button>

              <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 font-mono text-[11px] space-y-1">
                <div className="text-blue-700 font-bold">Auto-Generated Snort Filter:</div>
                <div className="text-slate-600 break-all">
                  drop ip {intel.indicator} any -&gt; $HOME_NET any (msg:"SOC Auto-Drop IOC"; sid:99901;)
                </div>
              </div>
            </div>
          </CyberCard>
        </div>
      )}
    </div>
  );
};
