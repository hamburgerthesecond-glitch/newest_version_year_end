import { ReactNode } from 'react';

export interface SlideData {
  id: number;
  title: string;
  subtitle?: string;
  content: ReactNode;
}

export interface TimelineItem {
  date: string;
  title: string;
  description: string;
}

export interface StatCardProps {
  label: string;
  value: string;
  trend?: 'up' | 'down' | 'neutral';
}
