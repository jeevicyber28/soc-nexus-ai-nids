import React from 'react';
import clsx from 'clsx';

interface CyberCardProps {
  children: React.ReactNode;
  title?: string;
  eyebrow?: string;
  action?: React.ReactNode;
  className?: string;
  variant?: 'white' | 'yellow' | 'sage' | 'charcoal';
  shadow?: 'none' | 'sm' | 'md' | 'lg';
  icon?: React.ReactNode;
  badge?: string;
}

export const CyberCard: React.FC<CyberCardProps> = ({
  children,
  title,
  eyebrow,
  action,
  className,
  variant = 'white',
  shadow = 'md',
  icon,
  badge
}) => {
  const bgStyles = {
    white: 'bg-white text-black',
    yellow: 'bg-[#ffe17c] text-black',
    sage: 'bg-[#b7c6c2] text-black',
    charcoal: 'bg-[#171e19] text-white'
  };

  const shadowStyles = {
    none: '',
    sm: 'shadow-[2px_2px_0px_0px_#000000]',
    md: 'shadow-[4px_4px_0px_0px_#000000]',
    lg: 'shadow-[8px_8px_0px_0px_#000000]'
  };

  const isCharcoal = variant === 'charcoal';

  return (
    <div
      className={clsx(
        'border-2 border-black rounded-2xl p-6 relative transition-all duration-150',
        bgStyles[variant],
        shadowStyles[shadow],
        className
      )}
    >
      {(title || eyebrow || action || icon || badge) && (
        <div
          className={clsx(
            'flex items-center justify-between pb-3.5 mb-4 border-b-2',
            isCharcoal ? 'border-gray-800' : 'border-black/10'
          )}
        >
          <div className="flex items-center gap-3">
            {icon && (
              <div
                className={clsx(
                  'w-9 h-9 rounded-xl border-2 border-black flex items-center justify-center shrink-0 shadow-[2px_2px_0px_0px_#000000]',
                  isCharcoal ? 'bg-[#ffe17c] text-black' : 'bg-black text-[#ffe17c]'
                )}
              >
                {icon}
              </div>
            )}
            <div>
              {eyebrow && (
                <span
                  className={clsx(
                    'text-[10px] font-cabinet font-extrabold tracking-wider uppercase',
                    isCharcoal ? 'text-[#b7c6c2]' : 'text-black/70'
                  )}
                >
                  {eyebrow}
                </span>
              )}
              {title && (
                <div className="flex items-center gap-2 mt-0.5">
                  <h3
                    className={clsx(
                      'text-base font-cabinet font-extrabold tracking-tight',
                      isCharcoal ? 'text-white' : 'text-black'
                    )}
                  >
                    {title}
                  </h3>
                  {badge && (
                    <span
                      className={clsx(
                        'px-2 py-0.5 text-[10px] font-cabinet font-extrabold rounded-md border-2 border-black shadow-[1px_1px_0px_0px_#000000]',
                        isCharcoal ? 'bg-[#ffe17c] text-black' : 'bg-black text-white'
                      )}
                    >
                      {badge}
                    </span>
                  )}
                </div>
              )}
            </div>
          </div>
          {action && <div className="flex items-center gap-2">{action}</div>}
        </div>
      )}
      {children}
    </div>
  );
};
