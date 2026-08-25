import React from 'react';
import { cn } from '../../utils/cn';

export interface LoadingStateProps {
  type?: 'card' | 'table' | 'kpi' | 'spinner';
  rows?: number;
  className?: string;
}

export const LoadingState: React.FC<LoadingStateProps> = ({
  type = 'spinner',
  rows = 4,
  className,
}) => {
  if (type === 'kpi') {
    return (
      <div className={cn('bg-white rounded-card p-4 border border-slate-200 animate-pulse space-y-3', className)}>
        <div className="flex items-center justify-between">
          <div className="w-8 h-8 rounded-lg bg-slate-200" />
          <div className="w-16 h-4 rounded bg-slate-200" />
        </div>
        <div className="w-24 h-6 rounded bg-slate-200 mt-2" />
        <div className="w-20 h-3 rounded bg-slate-100" />
      </div>
    );
  }

  if (type === 'table') {
    return (
      <div className={cn('w-full bg-white rounded-lg border border-slate-200 overflow-hidden', className)}>
        <div className="h-10 bg-slate-100/70 border-b border-slate-200 animate-pulse" />
        <div className="divide-y divide-slate-100 p-2 space-y-2">
          {Array.from({ length: rows }).map((_, i) => (
            <div key={i} className="h-8 bg-slate-50 animate-pulse rounded" />
          ))}
        </div>
      </div>
    );
  }

  if (type === 'card') {
    return (
      <div className={cn('bg-white rounded-card p-5 border border-slate-200 animate-pulse space-y-4', className)}>
        <div className="h-5 bg-slate-200 rounded w-1/3" />
        <div className="h-40 bg-slate-100 rounded-lg" />
      </div>
    );
  }

  return (
    <div className={cn('flex items-center justify-center p-8', className)}>
      <div className="w-8 h-8 border-2 border-brand-600 border-t-transparent rounded-full animate-spin" />
    </div>
  );
};
