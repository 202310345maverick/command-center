import { Personnel, Incident, Alert, WeatherData, Resource } from '@/types';

export const personnelData: Personnel[] = [
  {
    id: 'P001',
    name: 'Maverick Lance Coronel',
    role: 'operator',
    status: 'available',
    location: 'Command Center',
    lastUpdate: new Date('2024-01-15T08:30:00'),
    contact: '+63 921 816 2137',
    skills: ['Crisis Management', 'Communication', 'First Aid']
  },
  {
    id: 'P002',
    name: 'Shanelle Ferrer',
    role: 'responder',
    status: 'on-mission',
    location: 'Zone 3 - Fire Incident',
    lastUpdate: new Date('2024-01-15T09:15:00'),
    contact: '+63 917 234 5678',
    skills: ['Fire Suppression', 'Rescue Operations', 'EMT']
  },
  {
    id: 'P003',
    name: 'Lianne Dale Tamaño',
    role: 'medical',
    status: 'available',
    location: 'Medical Station Alpha',
    lastUpdate: new Date('2024-01-15T08:45:00'),
    contact: '+63 917 345 6789',
    skills: ['Emergency Medicine', 'Trauma Care', 'Triage']
  },
  {
    id: 'P004',
    name: 'Kapitantutan',
    role: 'security',
    status: 'busy',
    location: 'Central District Patrol',
    lastUpdate: new Date('2024-01-15T09:00:00'),
    contact: '+63 917 456 7890',
    skills: ['Crowd Control', 'Security Protocols', 'Crisis Intervention']
  },
  {
    id: 'P005',
    name: 'Niño Pajartin',
    role: 'technical',
    status: 'available',
    location: 'Communications Hub',
    lastUpdate: new Date('2024-01-15T08:00:00'),
    contact: '+63 917 567 8901',
    skills: ['Network Systems', 'Equipment Maintenance', 'GIS']
  }
];

export const incidentsData: Incident[] = [
  {
    id: 'INC001',
    type: 'fire',
    severity: 'high',
    status: 'active',
    location: {
      address: '123 Commercial Street, Zone 3',
      coordinates: [10.3157, 123.8854],
      zone: 'Zone 3'
    },
    description: 'Structural fire in commercial building, multiple floors affected',
    reportedAt: new Date('2024-01-15T08:45:00'),
    updatedAt: new Date('2024-01-15T09:20:00'),
    assignedPersonnel: ['P002', 'P006', 'P007'],
    resources: ['Fire Truck 1', 'Ambulance 2', 'Rescue Unit 1'],
    casualties: 2,
    estimatedResponseTime: 8
  },
  {
    id: 'INC002',
    type: 'medical',
    severity: 'medium',
    status: 'dispatched',
    location: {
      address: '45 Residential Avenue, Zone 1',
      coordinates: [10.3111, 123.8912],
      zone: 'Zone 1'
    },
    description: 'Elderly person with breathing difficulties',
    reportedAt: new Date('2024-01-15T09:10:00'),
    updatedAt: new Date('2024-01-15T09:15:00'),
    assignedPersonnel: ['P003'],
    resources: ['Ambulance 1'],
    estimatedResponseTime: 5
  },
  {
    id: 'INC003',
    type: 'infrastructure',
    severity: 'low',
    status: 'resolved',
    location: {
      address: '78 Main Road, Zone 2',
      coordinates: [10.3098, 123.8876],
      zone: 'Zone 2'
    },
    description: 'Fallen tree blocking roadway',
    reportedAt: new Date('2024-01-15T07:30:00'),
    updatedAt: new Date('2024-01-15T08:45:00'),
    assignedPersonnel: ['P008'],
    resources: ['Utility Truck 1'],
    estimatedResponseTime: 15
  }
];

export const alertsData: Alert[] = [
  {
    id: 'ALERT001',
    type: 'emergency',
    title: 'FIRE EMERGENCY',
    message: 'Major structural fire at 123 Commercial Street. Evacuate surrounding areas immediately.',
    target: 'zones',
    zones: ['Zone 3', 'Zone 4'],
    issuedBy: 'Maria Santos',
    issuedAt: new Date('2024-01-15T08:50:00'),
    priority: 1
  },
  {
    id: 'ALERT002',
    type: 'warning',
    title: 'WEATHER ADVISORY',
    message: 'Heavy rainfall expected between 14:00-17:00. Possible flooding in low-lying areas.',
    target: 'all',
    issuedBy: 'Weather Station',
    issuedAt: new Date('2024-01-15T07:00:00'),
    expiresAt: new Date('2024-01-15T17:00:00'),
    priority: 2
  },
  {
    id: 'ALERT003',
    type: 'info',
    title: 'ROAD CLOSURE',
    message: 'Main Road between Zone 2 and Zone 3 closed for emergency repairs until 12:00',
    target: 'public',
    issuedBy: 'Traffic Control',
    issuedAt: new Date('2024-01-15T08:00:00'),
    expiresAt: new Date('2024-01-15T12:00:00'),
    priority: 3
  }
];

export const weatherData: WeatherData = {
  temperature: 28,
  condition: 'rain',
  humidity: 85,
  windSpeed: 15,
  alerts: ['Heavy Rain Warning', 'Possible Flooding'],
  updatedAt: new Date('2024-01-15T09:00:00')
};

export const resourcesData: Resource[] = [
  {
    id: 'R001',
    type: 'vehicle',
    name: 'Fire Truck 1',
    status: 'in-use',
    location: 'Zone 3 - Incident Site',
    assignedTo: 'P002',
    lastMaintenance: new Date('2024-01-10T00:00:00')
  },
  {
    id: 'R002',
    type: 'vehicle',
    name: 'Ambulance 1',
    status: 'available',
    location: 'Medical Station Alpha',
    lastMaintenance: new Date('2024-01-12T00:00:00')
  },
  {
    id: 'R003',
    type: 'equipment',
    name: 'Rescue Kit A',
    status: 'available',
    location: 'Equipment Storage',
    lastMaintenance: new Date('2024-01-08T00:00:00')
  }
];

export const responseMetrics = {
  averageResponseTime: 6.2,
  incidentsThisMonth: 47,
  resolutionRate: 94.5,
  activePersonnel: 18,
  availableResources: 23
};