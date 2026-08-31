import React from 'react';
import { TermStatus } from '../../types';

interface BadgeProps {
  status?: TermStatus | 'CRITICAL' | 'HIGH_CONCERN' | 'MODERATE_PRESSURE' | 'REVIEW_REQUIRED' | 'STABLE' | 'PARTIAL' | 'READY' | 'NOT_READY';
  label?: string;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export const Badge: React.FC<BadgeProps> = ({ status, label, size = 'md', className = '' }) => {
  let style = 'bg-slate-100 text-slate-700 border-slate-200';
  let defaultLabel = label || status || '';

  switch (status) {
    case 'KNOWN':
      style = 'bg-emerald-50 text-emerald-800 border-emerald-200';
      defaultLabel = label || 'KNOWN';
      break;
    case 'STATED':
      style = 'bg-amber-50 text-amber-800 border-amber-200';
      defaultLabel = label || 'STATED (UNVERIFIED)';
      break;
    case 'ESTIMATED':
      style = 'bg-blue-50 text-blue-800 border-blue-200';
      defaultLabel = label || 'ESTIMATED';
      break;
    case 'UNKNOWN':
      style = 'bg-rose-50 text-rose-800 border-rose-200 font-semibold';
      defaultLabel = label || 'UNKNOWN';
      break;
    case 'NEEDS_VERIFICATION':
    case 'REVIEW_REQUIRED':
      style = 'bg-amber-50 text-amber-800 border-amber-300';
      defaultLabel = label || 'REVIEW REQUIRED';
      break;
    case 'CRITICAL':
    case 'HIGH_CONCERN':
      style = 'bg-rose-50 text-rose-800 border-rose-300 font-medium';
      defaultLabel = label || 'HIGH CONCERN';
      break;
    case 'MODERATE_PRESSURE':
      style = 'bg-amber-50 text-amber-800 border-amber-200';
      defaultLabel = label || 'MODERATE PRESSURE';
      break;
    case 'STABLE':
    case 'READY':
      style = 'bg-emerald-50 text-emerald-800 border-emerald-200';
      defaultLabel = label || 'STABLE';
      break;
    case 'PARTIAL':
      style = 'bg-amber-50 text-amber-900 border-amber-300 font-semibold';
      defaultLabel = label || 'PARTIAL READINESS';
      break;
    case 'NOT_READY':
      style = 'bg-rose-50 text-rose-900 border-rose-300 font-semibold';
      defaultLabel = label || 'NOT READY';
      break;
  }

  const sizeClasses = {
    sm: 'text-[11px] px-2 py-0.5',
    md: 'text-xs px-2.5 py-1',
    lg: 'text-sm px-3 py-1.5',
  };

  return (
    <span
      id={`badge-${defaultLabel.toLowerCase().replace(/[^a-z0-9]/g, '-')}`}
      className={`inline-flex items-center gap-1.5 font-medium border rounded-md uppercase tracking-wider whitespace-nowrap ${sizeClasses[size]} ${style} ${className}`}
    >
      {status === 'UNKNOWN' && (
        <span className="w-1.5 h-1.5 rounded-full bg-rose-500 animate-pulse" />
      )}
      {status === 'KNOWN' && (
        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
      )}
      {defaultLabel}
    </span>
  );
};
