'use client';

import Header from '@/components/organisms/Header/Header';
import Sidebar from '@/components/organisms/Sidebar';
import IncidentMap from '@/components/organisms/IncidentMap';
import WeatherWidget from '@/components/molecules/weatherwidget/WeatherWidget';

export default function MapsPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <div className="flex">
        <Sidebar />
        
        <main className="flex-1 p-8">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900">Situational Awareness</h1>
            <p className="text-gray-600 mt-2">Live incident mapping and resource tracking</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            <div className="lg:col-span-3">
              <IncidentMap />
            </div>
            
            <div className="space-y-6">
              <WeatherWidget />
              
              {/* Quick Stats */}
              <div className="bg-white rounded-xl shadow-md p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Map Statistics</h3>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Active Incidents</span>
                    <span className="font-semibold">3</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Personnel Online</span>
                    <span className="font-semibold text-green-600">18</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Resources Available</span>
                    <span className="font-semibold">12</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Zones Monitored</span>
                    <span className="font-semibold">6</span>
                  </div>
                </div>
              </div>

              {/* Map Controls */}
              <div className="bg-white rounded-xl shadow-md p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Map Controls</h3>
                <div className="space-y-3">
                  <button className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded-lg">
                    Show All Incidents
                  </button>
                  <button className="w-full bg-gray-600 hover:bg-gray-700 text-white py-2 px-4 rounded-lg">
                    Filter by Type
                  </button>
                  <button className="w-full bg-green-600 hover:bg-green-700 text-white py-2 px-4 rounded-lg">
                    Show Resources
                  </button>
                  <button className="w-full bg-purple-600 hover:bg-purple-700 text-white py-2 px-4 rounded-lg">
                    Heat Map View
                  </button>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}