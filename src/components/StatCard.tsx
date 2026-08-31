import React from 'react';

interface StatCardProps {
  title: string;
  value: string | number;
  subtitle?: string;
  icon: React.ReactNode;
  trend?: string;
  color?: 'purple' | 'cyan' | 'emerald' | 'amber' | 'rose';
  onClick?: () => void;
}

export const StatCard: React.FC<StatCardProps> = ({
  title,
  value,
  subtitle,
  icon,
  trend,
  color = 'purple',
  onClick,
}) => {
  const colorStyles = {
    purple: 'border-purple-500/30 text-purple-400 bg-purple-500/10',
    cyan: 'border-cyan-500/30 text-cyan-400 bg-cyan-500/10',
    emerald: 'border-emerald-500/30 text-emerald-400 bg-emerald-500/10',
    amber: 'border-amber-500/30 text-amber-400 bg-amber-500/10',
    rose: 'border-rose-500/30 text-rose-400 bg-rose-500/10',
  };

  return (
    <div
      onClick={onClick}
      className={`glass-card glass-card-hover p-5 rounded-2xl relative overflow-hidden transition-all duration-300 ${
        onClick ? 'cursor-pointer' : ''
      }`}
    >
      <div className="flex items-start justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-400">
            {title}
          </p>
          <h3 className="text-2xl lg:text-3xl font-extrabold mt-1 font-mono tracking-tight text-slate-100 dark:text-white">
            {value}
          </h3>
          {subtitle && (
            <p className="text-xs text-slate-400 mt-1 font-medium">{subtitle}</p>
          )}
          {trend && (
            <span className="inline-block mt-2 text-[11px] px-2 py-0.5 rounded-full font-medium bg-purple-500/15 text-purple-300">
              {trend}
            </span>
          )}
        </div>

        <div className={`p-3 rounded-xl border ${colorStyles[color]}`}>
          {icon}
        </div>
      </div>
    </div>
  );
};
