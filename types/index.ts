export interface Personnel {
  id: string;
  name: string;
  role: 'operator' | 'responder' | 'medical' | 'security' | 'technical';
  status: 'available' | 'busy' | 'offline' | 'on-mission';
  location: string;
  lastUpdate: Date;
  contact: string;
  skills: string[];
}

export interface Incident {
  id: string;
  type: 'fire' | 'medical' | 'security' | 'weather' | 'hazard' | 'infrastructure';
  severity: 'low' | 'medium' | 'high' | 'critical';
  status: 'reported' | 'dispatched' | 'active' | 'contained' | 'resolved';
  location: {
    address: string;
    coordinates: [number, number];
    zone: string;
  };
  description: string;
  reportedAt: Date;
  updatedAt: Date;
  assignedPersonnel: string[];
  resources: string[];
  casualties?: number;
  estimatedResponseTime: number;
}

export interface Alert {
  id: string;
  type: 'emergency' | 'warning' | 'info' | 'drill';
  title: string;
  message: string;
  target: 'all' | 'personnel' | 'public' | 'zones';
  zones?: string[];
  issuedBy: string;
  issuedAt: Date;
  expiresAt?: Date;
  priority: number;
}

export interface WeatherData {
  temperature: number;
  condition: 'clear' | 'cloudy' | 'rain' | 'storm' | 'fog';
  humidity: number;
  windSpeed: number;
  alerts: string[];
  updatedAt: Date;
}

export interface Resource {
  id: string;
  type: 'vehicle' | 'equipment' | 'supplies';
  name: string;
  status: 'available' | 'in-use' | 'maintenance';
  location: string;
  assignedTo?: string;
  lastMaintenance: Date;
}

// ADD THESE NEW TYPES:
export interface ResponseMetrics {
  averageResponseTime: number;
  incidentsThisMonth: number;
  resolutionRate: number;
  activePersonnel: number;
  availableResources: number;
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: string;
  department?: string;
  permissions?: string[];
}