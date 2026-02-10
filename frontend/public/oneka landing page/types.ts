
// Fix: Added React import to resolve 'Cannot find namespace React' error
import React from 'react';

export interface FeatureItem {
  title: string;
  description: string;
  icon: React.ReactNode;
}

export interface ChartData {
  month: string;
  expected: number;
  actualSpend: number;
  physicalProgress: number;
}