import React from 'react';
import { cn } from '../../utils/cn';

export type StatusVariant =
  | 'New'
  | 'Assigned'
  | 'In Progress'
  | 'Completed'
  | 'Low'
  | 'Medium'
  | 'High'
  | 'In Stock'
  | 'Low Stock'
  | 'Out of Stock'
  | 'Paid'
  | 'Partially Paid'
  | 'Pending'
  | 'Overdue'
  | string;

export interface StatusBadgeProps {
  status: StatusVariant;
  size?: 'sm' | 'md';
  className?: string;
  dot?: boolean;
}

export const StatusBadge: React.FC<StatusBadgeProps> = ({
  status,
  size = 'sm',
  className,
  dot = true,
}) => {
  const getBadgeStyle = (statusStr: string) => {
    switch (statusStr.toLowerCase()) {
      // Completed / Paid / In Stock (Success)
      case 'completed':
      case 'paid':
      case 'in stock':
        return {
          container: 'bg-emerald-50 text-emerald-700 border-emerald-200/60',
          dot: 'bg-emerald-500',
        };

      // In Progress / Medium / Assigned / Partially Paid (Cyan/Blue/Amber)
      case 'in progress':
        return {
          container: 'bg-cyan-50 text-cyan-700 border-cyan-200/60',
          dot: 'bg-cyan-500 animate-pulse',
        };
      case 'assigned':
        return {
          container: 'bg-indigo-50 text-indigo-700 border-indigo-200/60',
          dot: 'bg-indigo-500',
        };
      case 'partially paid':
        return {
          container: 'bg-amber-50 text-amber-700 border-amber-200/60',
          dot: 'bg-amber-500',
        };

      // New / Low
      case 'new':
        return {
          container: 'bg-blue-50 text-blue-700 border-blue-200/60',
          dot: 'bg-blue-500',
        };
      case 'low':
        return {
          container: 'bg-slate-100 text-slate-700 border-slate-200',
          dot: 'bg-slate-400',
        };

      // Medium / Low Stock (Warning)
      case 'medium':
      case 'low stock':
        return {
          container: 'bg-amber-50 text-amber-700 border-amber-200/70',
          dot: 'bg-amber-500',
        };

      // High / Danger / Out of Stock / Overdue / Pending
      case 'high':
      case 'out of stock':
      case 'overdue':
      case 'pending':
        return {
          container: 'bg-rose-50 text-rose-700 border-rose-200/70',
          dot: 'bg-rose-500',
        };

      default:
        return {
          container: 'bg-slate-100 text-slate-700 border-slate-200',
          dot: 'bg-slate-400',
        };
    }
  };

  const style = getBadgeStyle(status);
  const sizeClasses = size === 'sm' ? 'px-2 py-0.5 text-[11px]' : 'px-2.5 py-1 text-xs';

  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 font-medium rounded-md border tracking-wide whitespace-nowrap',
        sizeClasses,
        style.container,
        className
      )}
    >
      {dot && <span className={cn('w-1.5 h-1.5 rounded-full flex-shrink-0', style.dot)} />}
      {status}
    </span>
  );
};
