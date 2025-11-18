'use client';

import Header from '@/components/organisms/Header/Header';
import Sidebar from '@/components/organisms/Sidebar';
import PersonnelTracker from '@/components/organisms/PersonnelTracker';

export default function PersonnelPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <div className="flex">
        <Sidebar />
        
        <main className="flex-1 p-8">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900">Personnel Management</h1>
            <p className="text-gray-600 mt-2">Track and manage all emergency response personnel</p>
          </div>

          <PersonnelTracker />
        </main>
      </div>
    </div>
  );
}