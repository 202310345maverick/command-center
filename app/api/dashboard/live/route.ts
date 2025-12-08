// app/api/dashboard/live/route.ts
import { NextResponse } from 'next/server';
import { fetchDashboardData, getActiveIncidents, getAvailablePersonnel } from '@/lib/data';
import { Incident, Personnel, Alert } from '@/types';

export const dynamic = 'force-dynamic'; // Always fetch fresh data
export const revalidate = 0; // No cache

export async function GET() {
  try {
    const data = await fetchDashboardData();
    
    // Process data
    const response = {
      incidents: data.incidents,
      personnel: data.personnel,
      alerts: data.alerts,
      weather: data.weather,
      resources: data.resources,
      analytics: data.analytics,
      activeIncidents: getActiveIncidents(data.incidents),
      availablePersonnel: getAvailablePersonnel(data.personnel),
      timestamp: new Date().toISOString(),
      status: 'success',
    };

    return NextResponse.json(response, {
      headers: {
        'Cache-Control': 'no-store, max-age=0',
        'CDN-Cache-Control': 'no-store',
        'Vercel-CDN-Cache-Control': 'no-store',
      },
    });
  } catch (error) {
    console.error('Dashboard API error:', error);
    return NextResponse.json(
      { error: 'Failed to fetch dashboard data', status: 'error' },
      { status: 500 }
    );
  }
}