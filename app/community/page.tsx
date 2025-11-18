import Link from 'next/link';
import { Home, Users, Calendar, Award, Shield } from 'lucide-react';
import Sidebar from '@/components/organisms/Sidebar';

export default function CommunityPage() {
  const upcomingOperations = [
    {
      title: 'Emergency Response Drill',
      date: 'March 15, 2024',
      time: '09:00 AM',
      location: 'Operations Center',
      participants: 'All Teams'
    },
    {
      title: 'Crisis Management Training',
      date: 'March 22, 2024',
      time: '14:00 PM',
      location: 'Training Facility',
      participants: 'Command Staff'
    }
  ];

  const teamStats = [
    { label: 'Active Operators', value: 24 },
    { label: 'Response Teams', value: 8 },
    { label: 'Deployed Units', value: 12 },
    { label: 'Available Resources', value: 45 }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <Link href="/" className="flex items-center">
                <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center text-white mr-3">
                  <Shield size={24} />
                </div>
                <div>
                  <h1 className="text-xl font-bold text-gray-900">Command Center</h1>
                  <p className="text-gray-600 hidden sm:block">Operations Coordination</p>
                </div>
              </Link>
            </div>
            <nav className="flex space-x-4">
              <Link href="/" className="text-gray-600 hover:text-blue-600 flex items-center space-x-1">
                <Home size={20} />
                <span>Dashboard</span>
              </Link>
            </nav>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Operations Coordination</h1>
          <p className="text-gray-600">Team management and operational readiness</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Operations Manual */}
          <div className="bg-white rounded-xl shadow-md p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4 flex items-center space-x-2">
              <span>📋</span>
              <span>Operations Manual</span>
            </h2>
            <div className="space-y-3">
              {[
                '📖 Emergency Response Protocols',
                '🎯 Crisis Management Procedures',
                '🏃 Evacuation Coordination',
                '📞 Communication Protocols',
                '🔧 Equipment Guidelines',
                '🏥 First Response Procedures'
              ].map((item, index) => (
                <button
                  key={index}
                  className="w-full text-left p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors border border-gray-200"
                >
                  {item}
                </button>
              ))}
            </div>
            <button className="w-full mt-4 bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition-colors">
              Access Full Manual
            </button>
          </div>

          {/* Training & Drills */}
          <div className="bg-white rounded-xl shadow-md p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4 flex items-center space-x-2">
              <Calendar className="text-green-600" size={24} />
              <span>Training Schedule</span>
            </h2>
            
            <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-4">
              <h3 className="text-green-800 font-semibold">Next Drill: Full-Scale Exercise</h3>
              <div className="mt-2 space-y-1 text-green-700">
                <p>📅 Date: March 15, 2024</p>
                <p>⏰ Time: 09:00 AM</p>
                <p>📍 Location: Operations Center</p>
                <p>👥 Participants: All Response Teams</p>
              </div>
            </div>

            <div className="bg-gray-50 rounded-lg p-4 mb-4">
              <h3 className="text-gray-800 font-semibold mb-2">📊 Last Exercise Results</h3>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span>Response Time:</span>
                  <span className="text-blue-600 font-semibold">2:45 min</span>
                </div>
                <div className="flex justify-between">
                  <span>Coordination Score:</span>
                  <span className="text-green-600 font-semibold">92%</span>
                </div>
                <div className="flex justify-between">
                  <span>Team Participation:</span>
                  <span className="text-green-600 font-semibold">100%</span>
                </div>
              </div>
            </div>

            <button className="w-full bg-green-600 text-white py-2 rounded-lg hover:bg-green-700 transition-colors">
              Schedule Training
            </button>
          </div>

          {/* Team Management */}
          <div className="bg-white rounded-xl shadow-md p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4 flex items-center space-x-2">
              <Users className="text-purple-600" size={24} />
              <span>Team Management</span>
            </h2>
            
            <div className="space-y-4 mb-6">
              {teamStats.map((stat, index) => (
                <div key={index} className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                  <span className="text-gray-700">{stat.label}</span>
                  <span className="text-blue-600 font-bold text-lg">{stat.value}</span>
                </div>
              ))}
            </div>

            <div className="space-y-3">
              <button className="w-full bg-green-600 text-white py-2 rounded-lg hover:bg-green-700 transition-colors flex items-center justify-center space-x-2">
                <Users size={20} />
                <span>Add Team Member</span>
              </button>
              <button className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition-colors">
                View Team Roster
              </button>
              <button className="w-full bg-purple-600 text-white py-2 rounded-lg hover:bg-purple-700 transition-colors flex items-center justify-center space-x-2">
                <Award size={20} />
                <span>Performance Reports</span>
              </button>
            </div>
          </div>
        </div>

        {/* Upcoming Operations */}
        <div className="bg-white rounded-xl shadow-md p-6 mt-8">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">📅 Scheduled Operations</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {upcomingOperations.map((op, index) => (
              <div key={index} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                <h3 className="font-semibold text-gray-800 mb-2">{op.title}</h3>
                <div className="space-y-1 text-gray-600">
                  <p>📅 {op.date}</p>
                  <p>⏰ {op.time}</p>
                  <p>📍 {op.location}</p>
                  <p>👥 {op.participants}</p>
                </div>
                <button className="mt-3 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors w-full">
                  View Details
                </button>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}