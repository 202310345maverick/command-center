import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatTime(date: Date): string {
  return date.toLocaleTimeString('en-US', { 
    hour12: false, 
    hour: '2-digit', 
    minute: '2-digit' 
  });
}

export function formatDate(date: Date): string {
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric'
  });
}

export function getStatusColor(status: string): string {
  const colors = {
    available: 'text-green-600 bg-green-100',
    busy: 'text-yellow-600 bg-yellow-100',
    offline: 'text-gray-600 bg-gray-100',
    'on-mission': 'text-blue-600 bg-blue-100',
    active: 'text-red-600 bg-red-100',
    dispatched: 'text-orange-600 bg-orange-100',
    contained: 'text-yellow-600 bg-yellow-100',
    resolved: 'text-green-600 bg-green-100',
    low: 'text-green-600 bg-green-100',
    medium: 'text-yellow-600 bg-yellow-100',
    high: 'text-orange-600 bg-orange-100',
    critical: 'text-red-600 bg-red-100'
  };
  return colors[status as keyof typeof colors] || 'text-gray-600 bg-gray-100';
}

export function calculateResponseEfficiency(incidents: any[]): number {
  const resolved = incidents.filter(inc => inc.status === 'resolved');
  const onTime = resolved.filter(inc => inc.estimatedResponseTime <= 10);
  return resolved.length > 0 ? (onTime.length / resolved.length) * 100 : 100;
}