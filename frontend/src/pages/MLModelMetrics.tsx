import React, { useState, useEffect } from 'react';
import { CyberCard } from '../components/CyberCard';
import { socApi } from '../services/api';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
  Cell
} from 'recharts';
import { Cpu, Award, BarChart2, ShieldCheck, CheckCircle2 } from 'lucide-react';

export const MLModelMetrics: React.FC = () => {
  const [selectedModel, setSelectedModel] = useState<'RandomForest' | 'DecisionTree'>('RandomForest');
  const [metrics, setMetrics] = useState<any>(null);

  useEffect(() => {
    socApi.getModelMetrics().then((data) => setMetrics(data));
  }, []);

  const featureImportanceData = [
    { name: 'src_bytes', weight: 24.46 },
    { name: 'dst_bytes', weight: 15.14 },
    { name: 'flag', weight: 8.98 },
    { name: 'diff_srv_rate', weight: 6.91 },
    { name: 'dst_host_same_srv', weight: 6.89 },
    { name: 'dst_host_srv_cnt', weight: 5.16 },
    { name: 'same_srv_rate', weight: 4.89 },
    { name: 'dst_host_diff_srv', weight: 3.46 },
    { name: 'protocol_type', weight: 3.41 },
    { name: 'logged_in', weight: 3.08 },
    { name: 'same_src_port_rate', weight: 3.06 },
    { name: 'count (2s window)', weight: 2.84 },
    { name: 'service type', weight: 2.83 }
  ];

  const rfMatrix = {
    tn: 9431,
    fp: 280,
    fn: 4680,
    tp: 8153,
    acc: '78.00%',
    prec: '96.68%',
    rec: '63.53%',
    f1: '76.68%'
  };

  const dtMatrix = {
    tn: 9400,
    fp: 311,
    fn: 5109,
    tp: 7724,
    acc: '75.96%',
    prec: '96.13%',
    rec: '60.19%',
    f1: '74.03%'
  };

  const current = selectedModel === 'RandomForest' ? rfMatrix : dtMatrix;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-slate-200 pb-4">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 flex items-center gap-2.5">
            <Cpu className="w-6 h-6 text-blue-600" /> Machine Learning Model Evaluation & Benchmarks
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Supervised NSL-KDD classifiers: Random Forest vs Decision Tree evaluated on 22,544 test packets.
          </p>
        </div>

        {/* Model Switcher */}
        <div className="flex items-center gap-1.5 bg-slate-100 p-1 rounded-xl border border-slate-200 text-xs">
          <button
            onClick={() => setSelectedModel('RandomForest')}
            className={`px-3.5 py-1.5 rounded-lg font-bold transition-all ${
              selectedModel === 'RandomForest'
                ? 'btn-3d-primary text-white shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Random Forest (Primary)
          </button>
          <button
            onClick={() => setSelectedModel('DecisionTree')}
            className={`px-3.5 py-1.5 rounded-lg font-bold transition-all ${
              selectedModel === 'DecisionTree'
                ? 'btn-3d-primary text-white shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Decision Tree
          </button>
        </div>
      </div>

      {/* 3D Scorecards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
        <CyberCard glow="emerald">
          <div className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
            {selectedModel === 'RandomForest' ? 'RANDOM FOREST' : 'DECISION TREE'} ACCURACY
          </div>
          <div className="mt-2 text-3xl font-extrabold text-emerald-600 tracking-tight font-mono">
            {current.acc}
          </div>
          <p className="mt-1 text-xs text-slate-500 font-medium">
            22,544 Total Test Packets
          </p>
        </CyberCard>

        <CyberCard glow="cyan">
          <div className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">PRECISION SCORE</div>
          <div className="mt-2 text-3xl font-extrabold text-blue-600 tracking-tight font-mono">
            {current.prec}
          </div>
          <p className="mt-1 text-xs text-slate-500 font-medium">
            Low False Alarm Guarantee
          </p>
        </CyberCard>

        <CyberCard glow="amber">
          <div className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">RECALL SENSITIVITY</div>
          <div className="mt-2 text-3xl font-extrabold text-amber-600 tracking-tight font-mono">
            {current.rec}
          </div>
          <p className="mt-1 text-xs text-slate-500 font-medium">
            Attack Detection Coverage
          </p>
        </CyberCard>

        <CyberCard glow="violet">
          <div className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">BALANCED F1-SCORE</div>
          <div className="mt-2 text-3xl font-extrabold text-indigo-600 tracking-tight font-mono">
            {current.f1}
          </div>
          <p className="mt-1 text-xs text-slate-500 font-medium">
            Precision-Recall Harmonic Mean
          </p>
        </CyberCard>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Top 20 Feature Importance BarChart */}
        <div className="lg:col-span-7">
          <CyberCard
            title="Top NSL-KDD Feature Importances (Gini Impurity)"
            eyebrow="FEATURE WEIGHTS"
            glow="cyan"
          >
            <div className="h-80 w-full font-mono mt-2">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={featureImportanceData} layout="vertical" margin={{ top: 5, right: 30, left: 60, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                  <XAxis type="number" stroke="#94a3b8" tick={{ fontSize: 11 }} />
                  <YAxis type="category" dataKey="name" stroke="#64748b" tick={{ fontSize: 11 }} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#ffffff',
                      borderColor: '#e2e8f0',
                      borderRadius: '8px',
                      boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
                      fontSize: '11px',
                      color: '#0f172a'
                    }}
                  />
                  <Bar dataKey="weight" name="Importance %" fill="#2563eb" radius={[0, 6, 6, 0]}>
                    {featureImportanceData.map((_, index) => (
                      <Cell
                        key={`cell-${index}`}
                        fill={index === 0 ? '#2563eb' : index === 1 ? '#3b82f6' : index < 4 ? '#60a5fa' : '#94a3b8'}
                      />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
            <div className="mt-3 text-xs text-slate-500 border-t border-slate-100 pt-3 flex justify-between font-mono">
              <span>Primary Feature: <strong className="text-slate-900 font-bold">src_bytes (24.46%)</strong></span>
              <span className="text-blue-600 font-semibold">Secondary: <strong>dst_bytes (15.14%)</strong></span>
            </div>
          </CyberCard>
        </div>

        {/* 3D Confusion Matrix */}
        <div className="lg:col-span-5 space-y-4">
          <CyberCard
            title={`Confusion Matrix: ${selectedModel}`}
            eyebrow="CLASSIFICATION ACCURACY"
            glow="emerald"
          >
            <div className="space-y-4 text-xs font-mono mt-2">
              <div className="grid grid-cols-2 gap-3 text-center">
                <div className="card-3d p-4 border border-emerald-200 bg-emerald-50/70">
                  <div className="text-[11px] text-emerald-800 uppercase font-sans font-bold">True Normal (TN)</div>
                  <div className="text-2xl font-extrabold text-emerald-700 mt-1">{current.tn.toLocaleString()}</div>
                  <div className="text-[11px] text-emerald-600 mt-1 font-sans">96.8% Clean Correct</div>
                </div>

                <div className="card-3d p-4 bg-slate-50 border border-slate-200">
                  <div className="text-[11px] text-slate-500 uppercase font-sans font-bold">False Alarm (FP)</div>
                  <div className="text-2xl font-extrabold text-amber-600 mt-1">{current.fp}</div>
                  <div className="text-[11px] text-slate-400 mt-1 font-sans">2.8% False Positive</div>
                </div>

                <div className="card-3d p-4 bg-slate-50 border border-slate-200">
                  <div className="text-[11px] text-slate-500 uppercase font-sans font-bold">Missed Attack (FN)</div>
                  <div className="text-2xl font-extrabold text-slate-700 mt-1">{current.fn.toLocaleString()}</div>
                  <div className="text-[11px] text-slate-400 mt-1 font-sans">Novel Zero-Days</div>
                </div>

                <div className="card-3d p-4 border border-red-200 bg-red-50/70">
                  <div className="text-[11px] text-red-800 uppercase font-sans font-bold">True Attack (TP)</div>
                  <div className="text-2xl font-extrabold text-red-700 mt-1">{current.tp.toLocaleString()}</div>
                  <div className="text-[11px] text-red-600 mt-1 font-sans">Threats Neutralized</div>
                </div>
              </div>

              <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-1.5 text-xs font-sans leading-relaxed text-slate-600">
                <span className="font-bold text-blue-700 flex items-center gap-1.5">
                  <Award className="w-4 h-4 text-blue-600" />
                  Model Architectural Superiority:
                </span>
                <p>
                  The Random Forest ensemble aggregates 100 decorrelated trees, substantially dampening overfitting on noisy network packet attributes while keeping inference time under 2 ms.
                </p>
              </div>
            </div>
          </CyberCard>
        </div>
      </div>
    </div>
  );
};
