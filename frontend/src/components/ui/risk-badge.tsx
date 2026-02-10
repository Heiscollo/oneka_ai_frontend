import React from 'react';

type RiskLevel = 'low' | 'medium' | 'high' | 'critical';

interface RiskBadgeProps {
  riskLevel: RiskLevel;
  className?: string;
}

const riskConfig: Record<RiskLevel, { bg: string; text: string; label: string }> = {
  low: {
    bg: 'bg-emerald-100 dark:bg-emerald-900/30',
    text: 'text-emerald-700 dark:text-emerald-300',
    label: 'Low',
  },
  medium: {
    bg: 'bg-yellow-100 dark:bg-yellow-900/30',
    text: 'text-yellow-700 dark:text-yellow-300',
    label: 'Medium',
  },
  high: {
    bg: 'bg-orange-100 dark:bg-orange-900/30',
    text: 'text-orange-700 dark:text-orange-300',
    label: 'High',
  },
  critical: {
    bg: 'bg-red-100 dark:bg-red-900/30',
    text: 'text-red-700 dark:text-red-300',
    label: 'Critical',
  },
};

export default function RiskBadge({ riskLevel, className = '' }: RiskBadgeProps) {
  const config = riskConfig[riskLevel];

  return (
    <span
      className={`inline-flex items-center px-3 py-1 rounded-md text-sm font-medium ${config.bg} ${config.text} ${className}`}
    >
      {config.label}
    </span>
  );
}
