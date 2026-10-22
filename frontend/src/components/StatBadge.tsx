import React from 'react';
import clsx from 'clsx';
import { Severity, AlertStatus } from '../types';

export const SeverityBadge: React.FC<{ severity: Severity | string }> = ({ severity }) => {
  const styles: Record<string, string> = {
    Critical: 'bg-[#ef4444] text-white',
    High: 'bg-[#f97316] text-white',
    Medium: 'bg-[#ffe17c] text-black',
    Low: 'bg-[#b7c6c2] text-black'
  };

  const current = styles[severity] || styles.Low;

  return (
    <span
      className={clsx(
        'inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-cabinet font-extrabold uppercase rounded-lg border-2 border-black shadow-[2px_2px_0px_0px_#000000]',
        current
      )}
    >
      <span
        className={clsx('w-2 h-2 rounded-full border border-black', {
          'bg-white animate-pulse': severity === 'Critical',
          'bg-white': severity === 'High',
          'bg-black': severity === 'Medium' || severity === 'Low'
        })}
      />
      {severity}
    </span>
  );
};

export const StatusBadge: React.FC<{ status: AlertStatus | string }> = ({ status }) => {
  const styles: Record<string, string> = {
    Open: 'bg-[#ef4444] text-white',
    Investigating: 'bg-[#ffe17c] text-black',
    Contained: 'bg-[#b7c6c2] text-black',
    Resolved: 'bg-emerald-400 text-black',
    Closed: 'bg-gray-200 text-black',
    Online: 'bg-emerald-300 text-black',
    Isolated: 'bg-rose-500 text-white'
  };

  const current = styles[status] || 'bg-white text-black';

  return (
    <span
      className={clsx(
        'inline-flex items-center px-2.5 py-0.5 text-[11px] font-cabinet font-bold uppercase rounded-md border-2 border-black shadow-[1px_1px_0px_0px_#000000]',
        current
      )}
    >
      {status}
    </span>
  );
};

export const VerdictBadge: React.FC<{ verdict: 'ATTACK' | 'NORMAL' }> = ({ verdict }) => {
  return verdict === 'ATTACK' ? (
    <span className="inline-flex items-center gap-1.5 px-3 py-1 text-xs border-2 border-black bg-[#ef4444] text-white rounded-lg shadow-[2px_2px_0px_0px_#000000] font-cabinet font-extrabold uppercase">
      <span className="w-2 h-2 rounded-full bg-white border border-black animate-pulse" />
      ATTACK DETECTED
    </span>
  ) : (
    <span className="inline-flex items-center gap-1.5 px-3 py-1 text-xs border-2 border-black bg-emerald-400 text-black rounded-lg shadow-[2px_2px_0px_0px_#000000] font-cabinet font-extrabold uppercase">
      <span className="w-2 h-2 rounded-full bg-black" />
      NORMAL TRAFFIC
    </span>
  );
};
