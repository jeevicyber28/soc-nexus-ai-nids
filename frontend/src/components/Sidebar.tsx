import React from 'react';
import {
  LayoutDashboard,
  Activity,
  Cpu,
  ShieldAlert,
  SlidersHorizontal,
  KeyRound,
  Radar,
  Laptop,
  BarChart3,
  Bot,
  FileText,
  Shield,
  TrendingUp,
  FileCheck,
  Flame,
  Zap
} from 'lucide-react';
import clsx from 'clsx';
import { soundFx } from './AudioAlerts';

interface SidebarProps {
  activeTab: string;
  onTabChange: (tabId: string) => void;
  openAlertsCount: number;
}

export const Sidebar: React.FC<SidebarProps> = ({
  activeTab,
  onTabChange,
  openAlertsCount
}) => {
  const sections = [
    {
      title: 'PLATFORM SHOWCASE',
      badge: 'PRO',
      items: [
        { id: 'landing', label: 'Neo-Brutalist Showcase', icon: Flame, badge: 'HOT' }
      ]
    },
    {
      title: 'AUTONOMOUS MCP SOAR',
      badge: 'AI AGENT',
      items: [
        { id: 'mcp-agent', label: 'Autonomous MCP Agent', icon: Bot, badge: 'AUTO' }
      ]
    },
    {
      title: 'AI NETWORK INTRUSION DETECTION',
      badge: 'ML ENGINE',
      items: [
        { id: 'nids-dashboard', label: 'AI-NIDS Overview', icon: LayoutDashboard },
        { id: 'traffic', label: 'Live Traffic Stream', icon: Activity, badge: 'LIVE' },
        { id: 'detection', label: 'ML Test Bench', icon: Cpu },
        { id: 'traffic-logs', label: 'Traffic & Audit Logs', icon: FileText },
        { id: 'analytics', label: 'Threat Analytics', icon: TrendingUp },
        { id: 'metrics', label: 'Model Benchmarks (RF/DT)', icon: BarChart3 }
      ]
    },
    {
      title: 'SECURITY OPERATIONS CENTER',
      badge: 'COMMAND',
      items: [
        { id: 'hub', label: 'SOC Command Hub', icon: Shield },
        { id: 'alerts', label: 'Alerts Triage Center', icon: ShieldAlert, count: openAlertsCount },
        { id: 'response', label: 'Containment Playbooks', icon: SlidersHorizontal },
        { id: 'mitre', label: 'MITRE ATT&CK Matrix', icon: KeyRound },
        { id: 'threat', label: 'Threat Intel & IOCs', icon: Radar },
        { id: 'endpoints', label: 'Endpoint Forensics', icon: Laptop },
        { id: 'copilot', label: 'SOC AI Copilot', icon: Bot },
        { id: 'reports', label: 'Executive Reports', icon: FileCheck }
      ]
    }
  ];

  const handleSelect = (id: string) => {
    soundFx.playClick();
    onTabChange(id);
  };

  return (
    <aside className="w-72 bg-white border-r-2 border-black flex flex-col justify-between shrink-0 p-4 select-none">
      <div className="space-y-6 overflow-y-auto pr-1">
        {sections.map((section) => (
          <div key={section.title} className="space-y-2">
            <div className="px-2 flex items-center justify-between">
              <span className="text-[11px] font-cabinet font-extrabold tracking-wider text-black/60 uppercase">
                {section.title}
              </span>
              {section.badge && (
                <span className="text-[9px] font-cabinet font-extrabold px-1.5 py-0.5 rounded bg-[#b7c6c2] text-black border border-black shadow-[1px_1px_0px_0px_#000]">
                  {section.badge}
                </span>
              )}
            </div>

            <nav className="space-y-1.5 pt-0.5">
              {section.items.map((item) => {
                const Icon = item.icon;
                const isActive = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => handleSelect(item.id)}
                    className={clsx(
                      'w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-xs transition-all duration-150 text-left border-2',
                      isActive
                        ? 'bg-[#ffe17c] text-black font-cabinet font-extrabold border-black shadow-[4px_4px_0px_0px_#000] translate-x-1'
                        : 'bg-white text-black font-satoshi font-bold border-transparent hover:border-black hover:bg-slate-50 hover:translate-x-1'
                    )}
                  >
                    <div className="flex items-center gap-2.5">
                      <div
                        className={clsx(
                          'w-7 h-7 rounded-lg border-2 border-black flex items-center justify-center shrink-0 shadow-[1px_1px_0px_0px_#000]',
                          isActive ? 'bg-black text-[#ffe17c]' : 'bg-slate-100 text-black'
                        )}
                      >
                        <Icon className="w-3.5 h-3.5" />
                      </div>
                      <span className="leading-tight">{item.label}</span>
                    </div>

                    <div className="flex items-center gap-1.5">
                      {item.badge && (
                        <span className="text-[9px] font-cabinet font-extrabold px-1.5 py-0.5 rounded-md bg-emerald-400 text-black border border-black shadow-[1px_1px_0px_0px_#000]">
                          {item.badge}
                        </span>
                      )}
                      {typeof item.count === 'number' && item.count > 0 && (
                        <span className="text-[10px] font-cabinet font-extrabold px-2 py-0.5 rounded-full bg-red-600 text-white border border-black shadow-[1px_1px_0px_0px_#000]">
                          {item.count}
                        </span>
                      )}
                    </div>
                  </button>
                );
              })}
            </nav>
          </div>
        ))}
      </div>

      {/* Operator & System Card at Bottom */}
      <div className="pt-4 border-t-2 border-black/10">
        <div className="bg-[#171e19] text-white p-3.5 rounded-xl border-2 border-black shadow-[4px_4px_0px_0px_#000] flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg bg-[#ffe17c] text-black border-2 border-black flex items-center justify-center font-cabinet font-extrabold text-sm shrink-0 shadow-[1px_1px_0px_0px_#000]">
            <Zap className="w-5 h-5 fill-black" />
          </div>
          <div className="flex-1 min-w-0">
            <div className="font-cabinet font-extrabold text-xs text-white truncate">
              SOC SEC-OPS CORE
            </div>
            <div className="text-[10px] font-satoshi text-[#b7c6c2] truncate">
              RandomForest NSL-KDD
            </div>
          </div>
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 border border-black shrink-0 animate-pulse" />
        </div>
      </div>
    </aside>
  );
};
