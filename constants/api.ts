// constants/api.ts

// Base API URL - can be configured via environment variables
export const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000/api';

// Authentication endpoints
export const AUTH_ENDPOINTS = {
  LOGIN: '/auth/login',
  LOGOUT: '/auth/logout',
  REFRESH_TOKEN: '/auth/refresh',
  VERIFY_SESSION: '/auth/verify',
  CHANGE_PASSWORD: '/auth/change-password',
} as const;

// Alerts endpoints
export const ALERT_ENDPOINTS = {
  BASE: '/alerts',
  ACTIVE: '/alerts/active',
  ARCHIVED: '/alerts/archived',
  BY_ID: (id: string) => `/alerts/${id}`,
  CREATE: '/alerts',
  UPDATE: (id: string) => `/alerts/${id}`,
  DELETE: (id: string) => `/alerts/${id}`,
  ACKNOWLEDGE: (id: string) => `/alerts/${id}/acknowledge`,
  RESOLVE: (id: string) => `/alerts/${id}/resolve`,
  ESCALATE: (id: string) => `/alerts/${id}/escalate`,
  STATS: '/alerts/stats',
  TYPES: '/alerts/types',
  PRIORITIES: '/alerts/priorities',
} as const;

// Operations endpoints
export const OPERATIONS_ENDPOINTS = {
  BASE: '/operations',
  ACTIVE: '/operations/active',
  COMPLETED: '/operations/completed',
  BY_ID: (id: string) => `/operations/${id}`,
  CREATE: '/operations',
  UPDATE: (id: string) => `/operations/${id}`,
  CLOSE: (id: string) => `/operations/${id}/close`,
  ASSIGN_PERSONNEL: (id: string) => `/operations/${id}/assign`,
  UNASSIGN_PERSONNEL: (id: string) => `/operations/${id}/unassign`,
  RESOURCES: (id: string) => `/operations/${id}/resources`,
  TIMELINE: (id: string) => `/operations/${id}/timeline`,
  STATS: '/operations/stats',
  STATUSES: '/operations/statuses',
} as const;

// Personnel endpoints
export const PERSONNEL_ENDPOINTS = {
  BASE: '/personnel',
  ACTIVE: '/personnel/active',
  AVAILABLE: '/personnel/available',
  BY_ID: (id: string) => `/personnel/${id}`,
  STATUS: (id: string) => `/personnel/${id}/status`,
  LOCATION: (id: string) => `/personnel/${id}/location`,
  ASSIGNMENTS: (id: string) => `/personnel/${id}/assignments`,
  UPDATE_STATUS: (id: string) => `/personnel/${id}/status`,
  UPDATE_LOCATION: (id: string) => `/personnel/${id}/location`,
  DEPARTMENTS: '/personnel/departments',
  RANKS: '/personnel/ranks',
  STATUSES: '/personnel/statuses',
  SHIFTS: '/personnel/shifts',
  ON_DUTY: '/personnel/on-duty',
  OFF_DUTY: '/personnel/off-duty',
} as const;

// Maps endpoints
export const MAPS_ENDPOINTS = {
  BASE: '/maps',
  INCIDENTS: '/maps/incidents',
  PERSONNEL: '/maps/personnel',
  VEHICLES: '/maps/vehicles',
  FACILITIES: '/maps/facilities',
  GEO_FENCES: '/maps/geo-fences',
  HEATMAP: '/maps/heatmap',
  ROUTES: '/maps/routes',
  ZONES: '/maps/zones',
} as const;

// Analytics endpoints
export const ANALYTICS_ENDPOINTS = {
  BASE: '/analytics',
  RESPONSE_TIMES: '/analytics/response-times',
  INCIDENT_TRENDS: '/analytics/incident-trends',
  PERSONNEL_PERFORMANCE: '/analytics/personnel-performance',
  OPERATION_METRICS: '/analytics/operation-metrics',
  ALERT_STATS: '/analytics/alert-stats',
  REAL_TIME_METRICS: '/analytics/real-time',
  HISTORICAL_DATA: '/analytics/historical',
  DASHBOARD_SUMMARY: '/analytics/dashboard-summary',
  CHARTS: {
    RESPONSE_TIME: '/analytics/charts/response-time',
    INCIDENT_TRENDS: '/analytics/charts/incident-trends',
    PERSONNEL_ACTIVITY: '/analytics/charts/personnel-activity',
    ALERT_DISTRIBUTION: '/analytics/charts/alert-distribution',
  },
} as const;

// Weather endpoints
export const WEATHER_ENDPOINTS = {
  BASE: '/weather',
  CURRENT: '/weather/current',
  FORECAST: '/weather/forecast',
  ALERTS: '/weather/alerts',
  STATIONS: '/weather/stations',
} as const;

// System status endpoints
export const SYSTEM_ENDPOINTS = {
  BASE: '/system',
  STATUS: '/system/status',
  HEALTH: '/system/health',
  METRICS: '/system/metrics',
  LOGS: '/system/logs',
  CONFIG: '/system/config',
} as const;

// Real-time endpoints (WebSocket events)
export const REAL_TIME_EVENTS = {
  // Alert events
  ALERT_CREATED: 'alert:created',
  ALERT_UPDATED: 'alert:updated',
  ALERT_RESOLVED: 'alert:resolved',
  
  // Operation events
  OPERATION_CREATED: 'operation:created',
  OPERATION_UPDATED: 'operation:updated',
  OPERATION_CLOSED: 'operation:closed',
  
  // Personnel events
  PERSONNEL_STATUS_CHANGED: 'personnel:status-changed',
  PERSONNEL_LOCATION_UPDATED: 'personnel:location-updated',
  
  // System events
  SYSTEM_ALERT: 'system:alert',
  WEATHER_UPDATE: 'weather:update',
  
  // Map events
  INCIDENT_ADDED: 'map:incident-added',
  INCIDENT_UPDATED: 'map:incident-updated',
} as const;

// Utility function to build full API URL
export const buildApiUrl = (endpoint: string): string => {
  return `${API_BASE_URL}${endpoint}`;
};

// Export all endpoints as a single object for easier imports
export const API_ENDPOINTS = {
  ...AUTH_ENDPOINTS,
  ...ALERT_ENDPOINTS,
  ...OPERATIONS_ENDPOINTS,
  ...PERSONNEL_ENDPOINTS,
  ...MAPS_ENDPOINTS,
  ...ANALYTICS_ENDPOINTS,
  ...WEATHER_ENDPOINTS,
  ...SYSTEM_ENDPOINTS,
} as const;

// Common query keys for React Query
export const QUERY_KEYS = {
  AUTH: {
    ME: 'auth-me',
    SESSION: 'auth-session',
  },
  ALERTS: {
    ALL: 'alerts',
    ACTIVE: 'alerts-active',
    ARCHIVED: 'alerts-archived',
    BY_ID: (id: string) => `alert-${id}`,
    STATS: 'alerts-stats',
    TYPES: 'alert-types',
  },
  OPERATIONS: {
    ALL: 'operations',
    ACTIVE: 'operations-active',
    COMPLETED: 'operations-completed',
    BY_ID: (id: string) => `operation-${id}`,
    STATS: 'operations-stats',
  },
  PERSONNEL: {
    ALL: 'personnel',
    ACTIVE: 'personnel-active',
    AVAILABLE: 'personnel-available',
    BY_ID: (id: string) => `personnel-${id}`,
    DEPARTMENTS: 'personnel-departments',
    STATUSES: 'personnel-statuses',
  },
  MAPS: {
    INCIDENTS: 'map-incidents',
    PERSONNEL: 'map-personnel',
    VEHICLES: 'map-vehicles',
    FACILITIES: 'map-facilities',
  },
  ANALYTICS: {
    RESPONSE_TIMES: 'analytics-response-times',
    INCIDENT_TRENDS: 'analytics-incident-trends',
    PERSONNEL_PERFORMANCE: 'analytics-personnel-performance',
    DASHBOARD_SUMMARY: 'analytics-dashboard-summary',
  },
  WEATHER: {
    CURRENT: 'weather-current',
    FORECAST: 'weather-forecast',
    ALERTS: 'weather-alerts',
  },
  SYSTEM: {
    STATUS: 'system-status',
    HEALTH: 'system-health',
  },
} as const;

export default API_ENDPOINTS;