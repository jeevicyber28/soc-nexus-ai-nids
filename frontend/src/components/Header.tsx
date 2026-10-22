import React, { useState, useEffect } from 'react';
import {
  Zap,
  Activity,
  Download,
  Volume2,
  VolumeX,
  Sparkles,
  Wifi,
  Flame,
  LayoutDashboard,
  ShieldAlert
} from 'lucide-react';
import { soundFx } from './AudioAlerts';

interface HeaderProps {
  threatScore: number;
  defconLevel: string;
  packetsInspected: number;
  wsConnected: boolean;
  onSimulateBurst: () => void;
  activeAlertsCount: number;
  cursorFxEnabled?: boolean;
  onToggleCursorFx?: () => void;
  onNavigate?: (tabId: string) => void;
  activeTab?: string;
}

export const Header: React.FC<HeaderProps> = ({
  threatScore,
  defconLevel,
  packetsInspected,
  wsConnected,
  onSimulateBurst,
  activeAlertsCount,
  cursorFxEnabled = true,
  onToggleCursorFx,
  onNavigate,
  activeTab = 'nids-dashboard'
}) => {
  const [soundOn, setSoundOn] = useState(true);
  const [timeStr, setTimeStr] = useState('');

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setTimeStr(now.toLocaleTimeString() + ' | UTC ' + now.toISOString().slice(11, 19));
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const toggleSound = () => {
    soundFx.enabled = !soundOn;
    setSoundOn(!soundOn);
    if (!soundOn) soundFx.playSuccess();
  };

  const navLinks = [
    { id: 'nids-dashboard', label: 'Overview' },
    { id: 'mcp-agent', label: 'MCP Agent' },
    { id: 'traffic', label: 'Live Stream' },
    { id: 'detection', label: 'Test Bench' },
    { id: 'hub', label: 'SOC Command' },
    { id: 'alerts', label: 'Alerts', badge: activeAlertsCount > 0 ? activeAlertsCount : undefined },
    { id: 'response', label: 'Playbooks' },
    { id: 'landing', label: 'Landing UI' }
  ];

  return (
    <header className="sticky top-0 z-50 h-20 bg-[#ffe17c] border-b-2 border-black px-6 flex items-center justify-between gap-4 select-none">
      {/* Brand & Pill */}
      <div className="flex items-center gap-3">
        <button
          onClick={() => onNavigate?.('landing')}
          className="flex items-center gap-3 text-left focus:outline-none"
        >
          <div className="w-10 h-10 bg-black flex items-center justify-center border-2 border-black rounded-lg shadow-[2px_2px_0px_0px_#000]">
            <Zap className="w-6 h-6 text-[#ffe17c] fill-[#ffe17c]" />
          </div>
          <div className="flex items-center gap-2">
            <span className="font-cabinet font-extrabold text-xl md:text-2xl text-black tracking-tight uppercase">
              NEXUS AI-NIDS
            </span>
            <span className="bg-white text-black font-cabinet font-extrabold text-[10px] px-2 py-0.5 rounded-full border-2 border-black shadow-[1px_1px_0px_0px_#000]">
              v2.0 PRO
            </span>
          </div>
        </button>
      </div>

      {/* Center Links (Satoshi Bold) */}
      <nav className="hidden lg:flex items-center gap-6">
        {navLinks.map((item) => {
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => {
                soundFx.playClick();
                onNavigate?.(item.id);
              }}
              className={`font-satoshi text-xs font-bold uppercase tracking-wider transition-all flex items-center gap-1.5 ${
                isActive
                  ? 'text-black underline underline-offset-8 decoration-2 font-extrabold'
                  : 'text-black/80 hover:text-black hover:underline underline-offset-8'
              }`}
            >
              {item.label}
              {item.badge && (
                <span className="w-4 h-4 rounded-full bg-red-600 text-white text-[9px] flex items-center justify-center border border-black font-cabinet">
                  {item.badge}
                </span>
              )}
            </button>
          );
        })}
      </nav>

      {/* Right Action Controls with 2px borders & hard shadows */}
      <div className="flex items-center gap-2.5">
        {/* DEFCON & Threat Indicator */}
        <div className="hidden sm:flex items-center gap-2 bg-black text-[#ffe17c] px-3 py-1.5 rounded-xl border-2 border-black shadow-[2px_2px_0px_0px_#000]">
          <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
          <span className="font-cabinet font-bold text-xs uppercase tracking-wider">DEFCON 2</span>
          <span className="text-white/60 font-mono text-xs">|</span>
          <span className="font-cabinet font-extrabold text-xs text-red-400">
            {threatScore}% RISK
          </span>
        </div>

        {/* Live Inspected Packets Counter */}
        <div className="hidden xl:flex items-center gap-2 bg-white text-black px-3 py-1.5 rounded-xl border-2 border-black shadow-[2px_2px_0px_0px_#000]">
          <Activity className="w-3.5 h-3.5 text-black" />
          <span className="font-mono font-bold text-xs tabular-nums">
            {packetsInspected.toLocaleString()}
          </span>
          <span className="bg-emerald-400 text-black text-[9px] font-cabinet font-bold px-1.5 py-0.2 rounded border border-black">
            LIVE
          </span>
        </div>

        {/* Attack Burst Tactile Button */}
        <button
          onClick={() => {
            soundFx.playAlert();
            onSimulateBurst();
          }}
          className="bg-black text-[#ffe17c] hover:bg-[#171e19] px-3.5 py-2 text-xs font-cabinet font-extrabold rounded-xl border-2 border-black shadow-[3px_3px_0px_0px_#000] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[1px_1px_0px_0px_#000] active:translate-x-[3px] active:translate-y-[3px] active:shadow-none transition-all flex items-center gap-1.5"
          title="Simulate high-velocity DoS SYN flood burst"
        >
          <Zap className="w-3.5 h-3.5 fill-[#ffe17c]" />
          <span className="hidden sm:inline">+ SIMULATE ATTACK</span>
        </button>

        {/* Download ZIP Button */}
        <a
          href="http://127.0.0.1:8000/download-zip"
          download="soc-nexus-ai-nids-merged.zip"
          className="bg-white text-black hover:bg-slate-100 px-3 py-2 text-xs font-cabinet font-extrabold rounded-xl border-2 border-black shadow-[3px_3px_0px_0px_#000] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[1px_1px_0px_0px_#000] active:translate-x-[3px] active:translate-y-[3px] active:shadow-none transition-all flex items-center gap-1.5"
          title="Download complete merged codebase as ZIP archive"
        >
          <Download className="w-3.5 h-3.5" />
          <span className="hidden md:inline">ZIP</span>
        </a>

        {/* Sparkle Cursor Toggle */}
        <button
          onClick={onToggleCursorFx}
          title={cursorFxEnabled ? 'Disable Sparkle Network Cursor' : 'Enable Sparkle Network Cursor'}
          className={`p-2 rounded-xl border-2 border-black shadow-[2px_2px_0px_0px_#000] transition-all hover:translate-x-[1px] hover:translate-y-[1px] ${
            cursorFxEnabled ? 'bg-white text-black' : 'bg-gray-200 text-gray-500'
          }`}
        >
          <Sparkles className="w-3.5 h-3.5 fill-black" />
        </button>

        {/* Sound Toggle */}
        <button
          onClick={toggleSound}
          title={soundOn ? 'Mute Audio Alerts' : 'Enable Tactical Audio Alerts'}
          className={`p-2 rounded-xl border-2 border-black shadow-[2px_2px_0px_0px_#000] transition-all hover:translate-x-[1px] hover:translate-y-[1px] ${
            soundOn ? 'bg-white text-black' : 'bg-gray-200 text-gray-500'
          }`}
        >
          {soundOn ? <Volume2 className="w-3.5 h-3.5 text-black" /> : <VolumeX className="w-3.5 h-3.5 text-gray-500" />}
        </button>
      </div>
    </header>
  );
};
