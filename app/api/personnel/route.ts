// app/api/personnel/route.ts - API route for personnel
import { NextResponse } from 'next/server';
import { fetchPersonnelData } from '@/lib/data';

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const status = searchParams.get('status');
    
    const personnel = await fetchPersonnelData();
    
    const filteredPersonnel = status 
      ? personnel.filter(p => p.status === status)
      : personnel;
    
    return NextResponse.json({
      success: true,
      data: filteredPersonnel,
      count: filteredPersonnel.length,
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    console.error('Personnel API error:', error);
    return NextResponse.json(
      { error: 'Failed to fetch personnel data', status: 'error' },
      { status: 500 }
    );
  }
}

export const revalidate = 60;