import React, { useState } from 'react';
import { CyberCard } from '../components/CyberCard';
import { socApi } from '../services/api';
import {
  Bot,
  Send,
  Sparkles,
  Terminal,
  Copy,
  Check
} from 'lucide-react';
import { soundFx } from '../components/AudioAlerts';

interface Message {
  role: 'assistant' | 'user';
  text: string;
}

export const SOCCopilot: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: 'assistant',
      text: `### 🤖 SOC AI Copilot Ready

I am your Autonomous Security Intelligence Assistant, monitoring telemetry across:
- **AI-NIDS NSL-KDD Classifiers** (Live Packet Stream)
- **Wazuh SIEM Events** (Endpoint Windows & Linux Logs)
- **Zeek Network IDS** (Network Flows & Sessions)
- **VirusTotal Multi-Engine Reputation**

Ask any security question or click a suggested prompt below.`
    }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [copiedIdx, setCopiedIdx] = useState<number | null>(null);

  const quickPrompts = [
    'Analyze PowerShell execution on WIN-CLIENT-01',
    'Explain DoS Neptune SYN Flood (T1499.002)',
    'Generate firewall drop rules for 185.220.101.17',
    'Summarize current incident INC-2026-0042'
  ];

  const handleSend = async (customPrompt?: string) => {
    const query = customPrompt || input;
    if (!query.trim() || loading) return;

    soundFx.playClick();
    const userMsg: Message = { role: 'user', text: query };
    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setLoading(true);

    try {
      const reply = await socApi.askCopilot(query);
      soundFx.playSuccess();
      setMessages((prev) => [...prev, { role: 'assistant', text: reply }]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          role: 'assistant',
          text: 'Unable to connect to Copilot backend. Ensure backend server is running on port 8000.'
        }
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = (text: string, idx: number) => {
    navigator.clipboard.writeText(text);
    setCopiedIdx(idx);
    setTimeout(() => setCopiedIdx(null), 2000);
  };

  return (
    <div className="space-y-6">
      <CyberCard
        title="Security AI Copilot & Analyst Assistant"
        eyebrow="INTELLIGENT REASONING"
        glow="violet"
      >
        <p className="text-xs text-slate-500">
          Context-aware cyber copilot trained to analyze suspicious payloads, generate containment firewall rules, and guide incident investigations.
        </p>
      </CyberCard>

      {/* Suggested Queries */}
      <div className="flex flex-wrap items-center gap-2.5">
        <span className="text-[11px] text-slate-500 font-bold uppercase">Suggested:</span>
        {quickPrompts.map((p) => (
          <button
            key={p}
            onClick={() => handleSend(p)}
            className="btn-3d btn-3d-secondary px-3.5 py-1.5 text-xs flex items-center gap-1.5 font-semibold text-slate-700"
          >
            <Sparkles className="w-3.5 h-3.5 text-indigo-600" />
            {p}
          </button>
        ))}
      </div>

      {/* Chat Messages Panel */}
      <CyberCard className="min-h-[500px] flex flex-col justify-between">
        <div className="space-y-4 max-h-[520px] overflow-y-auto pr-2 text-xs">
          {messages.map((m, idx) => (
            <div
              key={idx}
              className={`flex items-start gap-3.5 p-4 rounded-xl leading-relaxed ${
                m.role === 'assistant'
                  ? 'card-3d bg-slate-50/80 text-slate-800 border-slate-200'
                  : 'bg-blue-50 border border-blue-200 text-blue-900 ml-8 shadow-xs font-medium'
              }`}
            >
              <div
                className={`sphere-3d p-2.5 shrink-0 ${
                  m.role === 'assistant' ? 'bg-blue-600 text-white' : 'bg-indigo-600 text-white'
                }`}
              >
                {m.role === 'assistant' ? <Bot className="w-4 h-4" /> : <Terminal className="w-4 h-4" />}
              </div>

              <div className="flex-1 overflow-x-auto whitespace-pre-wrap font-sans text-xs">
                {m.text}
              </div>

              {m.role === 'assistant' && (
                <button
                  onClick={() => handleCopy(m.text, idx)}
                  className="btn-3d btn-3d-secondary p-1.5 text-slate-500 hover:text-slate-800 shrink-0"
                  title="Copy text"
                >
                  {copiedIdx === idx ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                </button>
              )}
            </div>
          ))}

          {loading && (
            <div className="flex items-center gap-3 p-4 rounded-xl card-3d text-blue-700 text-xs animate-pulse font-semibold">
              <Bot className="w-4 h-4 animate-spin" />
              Copilot is analyzing current telemetry and drafting recommendations...
            </div>
          )}
        </div>

        {/* Input Field */}
        <div className="mt-4 pt-4 border-t border-slate-100">
          <div className="flex items-center gap-3">
            <input
              type="text"
              placeholder="Ask Copilot about any alert, adversary IP, MITRE technique, or firewall rule..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              className="flex-1 px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-blue-500 focus:bg-white"
            />
            <button
              onClick={() => handleSend()}
              disabled={loading || !input.trim()}
              className="btn-3d btn-3d-primary px-6 py-3 text-xs font-bold flex items-center gap-2 shadow-md disabled:opacity-50"
            >
              <Send className="w-4 h-4" />
              Ask Copilot
            </button>
          </div>
        </div>
      </CyberCard>
    </div>
  );
};
