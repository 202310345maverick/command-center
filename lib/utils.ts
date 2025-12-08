// lib/utils.ts
import { Incident, Personnel } from '@/types';

// Format time as HH:MM AM/PM
export function formatTime(dateString: string | Date): string {
  const date = typeof dateString === 'string' ? new Date(dateString) : dateString;
  return date.toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
  });
}

// Format date as "Jan 15, 2024"
export function formatDate(dateString: string | Date): string {
  const date = typeof dateString === 'string' ? new Date(dateString) : dateString;
  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric'
  });
}

// Get CSS classes based on status
export function getStatusColor(status: string): string {
  switch (status.toLowerCase()) {
    case 'high':
    case 'critical':
      return 'bg-red-100 text-red-800';
    case 'medium':
    case 'warning':
      return 'bg-yellow-100 text-yellow-800';
    case 'low':
    case 'info':
      return 'bg-blue-100 text-blue-800';
    case 'available':
    case 'resolved':
      return 'bg-green-100 text-green-800';
    case 'busy':
    case 'dispatched':
      return 'bg-orange-100 text-orange-800';
    default:
      return 'bg-gray-100 text-gray-800';
  }
}

// Calculate response metrics
export function calculateResponseMetrics(incidents: Incident[], personnel: Personnel[]) {
  const activeIncidents = incidents.filter(inc => 
    inc.status === 'active' || inc.status === 'dispatched'
  );
  
  const availablePersonnel = personnel.filter(p => p.status === 'available');
  
  const resolvedIncidents = incidents.filter(inc => inc.status === 'resolved');
  const avgResponseTime = resolvedIncidents.length > 0
    ? resolvedIncidents.reduce((sum, inc) => sum + (inc.estimatedResponseTime || 0), 0) / resolvedIncidents.length
    : 0;
  
  return {
    activeIncidents: activeIncidents.length,
    availablePersonnel: availablePersonnel.length,
    totalIncidents: incidents.length,
    totalPersonnel: personnel.length,
    avgResponseTime: Math.round(avgResponseTime * 10) / 10,
    resolutionRate: resolvedIncidents.length > 0
      ? Math.round((resolvedIncidents.length / incidents.length) * 100)
      : 0,
  };
}

// Calculate response efficiency score
export function calculateResponseEfficiency(incidents: Incident[]): number {
  if (!incidents || incidents.length === 0) return 100;
  
  const total = incidents.length;
  const resolved = incidents.filter(inc => inc.status === 'resolved').length;
  const active = incidents.filter(inc => 
    inc.status === 'active' || inc.status === 'dispatched'
  ).length;
  
  const resolutionRate = (resolved / total) * 100;
  const activePenalty = Math.min(30, active * 10);
  const efficiency = resolutionRate - activePenalty;
  
  return Math.max(0, Math.min(100, Math.round(efficiency * 10) / 10));
}

// Utility for conditional class names (similar to clsx or class-variance-authority)
export function cn(...classes: (string | boolean | undefined | null)[]): string {
  return classes.filter(Boolean).join(' ');
}

// Format duration in minutes to "Xh Ym" format
export function formatDuration(minutes: number): string {
  if (minutes < 60) {
    return `${minutes}m`;
  }
  const hours = Math.floor(minutes / 60);
  const remainingMinutes = minutes % 60;
  return `${hours}h ${remainingMinutes}m`;
}

// Get priority badge color
export function getPriorityColor(priority: number): string {
  switch (priority) {
    case 1: return 'bg-red-100 text-red-800';
    case 2: return 'bg-yellow-100 text-yellow-800';
    case 3: return 'bg-blue-100 text-blue-800';
    default: return 'bg-gray-100 text-gray-800';
  }
}

// Filter incidents by status
export function filterIncidentsByStatus(incidents: Incident[], status: string[]): Incident[] {
  return incidents.filter(incident => status.includes(incident.status));
}

// Search incidents by keyword
export function searchIncidents(incidents: Incident[], keyword: string): Incident[] {
  const searchTerm = keyword.toLowerCase();
  return incidents.filter(incident => 
    incident.type.toLowerCase().includes(searchTerm) ||
    incident.location.address.toLowerCase().includes(searchTerm) ||
    incident.description.toLowerCase().includes(searchTerm) ||
    incident.location.zone.toLowerCase().includes(searchTerm)
  );
}