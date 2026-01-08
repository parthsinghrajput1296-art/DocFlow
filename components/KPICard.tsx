
import React from 'react';

interface KPICardProps {
  label: string;
  value: string | number;
  icon: React.ReactNode;
  trend?: {
    value: string;
    isUp: boolean;
  };
  variant?: 'default' | 'danger' | 'warning';
}

const KPICard: React.FC<KPICardProps> = ({ label, value, icon, trend, variant = 'default' }) => {
  const variantStyles = {
    default: 'bg-white dark:bg-slate-900 border-gray-200 dark:border-slate-800',
    danger: 'bg-red-50 dark:bg-red-900/10 border-red-100 dark:border-red-900/20 text-red-900 dark:text-red-100',
    warning: 'bg-amber-50 dark:bg-amber-900/10 border-amber-100 dark:border-amber-900/20 text-amber-900 dark:text-amber-100'
  };

  return (
    <div className={`p-10 rounded-[2.5rem] border shadow-sm flex flex-col justify-between transition-all hover:shadow-lg ${variantStyles[variant]}`}>
      <div className="flex items-center justify-between mb-8">
        <span className={`text-lg font-bold uppercase tracking-widest ${variant === 'default' ? 'text-gray-400 dark:text-slate-500' : ''}`}>
          {label}
        </span>
        <div className={`p-4 rounded-2xl ${variant === 'default' ? 'bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400' : 'bg-white/50 dark:bg-slate-800/50'}`}>
          {icon}
        </div>
      </div>
      <div className="flex items-end justify-between">
        <div>
          <h3 className="text-5xl font-black tracking-tight dark:text-white">{value}</h3>
          {trend && (
            <p className={`text-base mt-3 font-bold ${trend.isUp ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'}`}>
              {trend.isUp ? '↑' : '↓'} {trend.value} <span className="text-gray-400 dark:text-slate-500 font-normal">this month</span>
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default KPICard;
