import React from 'react';
import {
  ShoppingBag,
  TrendingUp,
  Wrench,
  Receipt,
  Clock,
  Layers,
  AlertTriangle,
  ArrowUpRight,
  ArrowDownRight,
  Minus
} from 'lucide-react';
import { cn } from '../../utils/cn';
import type { KpiMetric } from '../../types';

const iconMap: Record<string, React.ElementType> = {
  ShoppingBag,
  TrendingUp,
  Wrench,
  Receipt,
  Clock,
  Layers,
  AlertTriangle,
};

export interface KpiCardProps {
  metric: KpiMetric;
  onClick?: () => void;
  className?: string;
}

export const KpiCard: React.FC<KpiCardProps> = ({ metric, onClick, className }) => {
  const IconComponent = iconMap[metric.iconName] || TrendingUp;

  const isPositive = metric.change?.startsWith('+') || metric.changeType === 'positive';
  const isNegative = metric.change?.startsWith('-') || metric.changeType === 'negative';

  return (
    <div
      onClick={onClick}
      className={cn(
        'bg-white rounded-xl p-3 sm:p-3.5 border border-slate-200/90 shadow-card hover:shadow-card-hover transition-all duration-200 flex flex-col justify-between cursor-pointer group relative overflow-hidden',
        className
      )}
    >
      {/* Top Header: Icon + Title */}
      <div className="flex items-center gap-1.5 min-w-0">
        <div
          className={cn(
            'w-6 h-6 rounded-md flex items-center justify-center flex-shrink-0 transition-transform duration-200 group-hover:scale-105',
            metric.iconBgColor || 'bg-blue-50 text-brand-600'
          )}
        >
          <IconComponent className="w-3.5 h-3.5" />
        </div>
        <span
          className="text-[11px] font-semibold text-slate-500 truncate tracking-tight"
          title={metric.title}
        >
          {metric.title}
        </span>
      </div>

      {/* Main Pricing / Metric Value */}
      <div className="mt-2.5">
        <h4 className="text-[17px] sm:text-[18px] xl:text-[19px] 2xl:text-[20px] font-bold text-slate-900 tracking-tight leading-none whitespace-nowrap tabular-nums">
          {metric.value}
        </h4>

        {/* Change Indicator & Subtext */}
        {(metric.change || metric.subtext) && (
          <div className="flex items-center gap-1 mt-1.5 flex-wrap">
            {metric.change && (
              <span
                className={cn(
                  'inline-flex items-center text-[10px] font-bold px-1 py-0.5 rounded leading-none whitespace-nowrap',
                  isPositive && 'bg-emerald-50 text-emerald-700',
                  isNegative && 'bg-rose-50 text-rose-700',
                  !isPositive && !isNegative && 'bg-slate-100 text-slate-700'
                )}
              >
                {isPositive && <ArrowUpRight className="w-2.5 h-2.5 mr-0.5" />}
                {isNegative && <ArrowDownRight className="w-2.5 h-2.5 mr-0.5" />}
                {!isPositive && !isNegative && <Minus className="w-2.5 h-2.5 mr-0.5" />}
                {metric.change}
              </span>
            )}
            {metric.subtext && (
              <span className="text-[10px] text-slate-400 font-normal truncate">
                {metric.subtext}
              </span>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
