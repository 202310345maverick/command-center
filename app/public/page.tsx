import Link from 'next/link';
import { AlertTriangle, Users, Map, Phone, Shield } from 'lucide-react';

export default function PublicPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center text-white mr-3">
                <Shield size={24} />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">Command Center</h1>
                <p className="text-gray-600">Emergency Operations System</p>
              </div>
            </div>
            <nav className="hidden md:flex space-x-8">
              <Link href="/public" className="text-blue-600 font-medium">Home</Link>
              <Link href="/login" className="text-gray-600 hover:text-blue-600">Operator Login</Link>
            </nav>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
            Community Safety
            <span className="block text-blue-600">Command Center</span>
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
            Centralized emergency management platform for real-time coordination, 
            alert distribution, and community safety operations.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
            <Link 
              href="/login" 
              className="bg-red-600 hover:bg-red-700 text-white px-8 py-4 rounded-lg font-semibold flex items-center justify-center space-x-2 transition-colors"
            >
              <AlertTriangle size={24} />
              <span>EMERGENCY ACCESS</span>
            </Link>
            <Link 
              href="/login" 
              className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-lg font-semibold transition-colors"
            >
              OPERATOR LOGIN
            </Link>
          </div>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16">
          <div className="bg-white p-8 rounded-xl shadow-md text-center">
            <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <AlertTriangle className="text-blue-600" size={32} />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-4">Emergency Response</h3>
            <p className="text-gray-600">
              24/7 monitoring and rapid response coordination for all types of emergencies.
            </p>
          </div>

          <div className="bg-white p-8 rounded-xl shadow-md text-center">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Users className="text-green-600" size={32} />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-4">Community Safety</h3>
            <p className="text-gray-600">
              Coordinated efforts between emergency services and community resources.
            </p>
          </div>

          <div className="bg-white p-8 rounded-xl shadow-md text-center">
            <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Map className="text-orange-600" size={32} />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-4">Live Monitoring</h3>
            <p className="text-gray-600">
              Real-time situational awareness with live maps and incident tracking.
            </p>
          </div>
        </div>

        {/* Emergency Contacts */}
        <div className="bg-white rounded-xl shadow-md p-8 mt-12">
          <h2 className="text-2xl font-bold text-gray-900 text-center mb-8">Emergency Contacts</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { name: 'Police Emergency', number: '911', description: 'Immediate police response' },
              { name: 'Fire Department', number: '911', description: 'Fire and rescue services' },
              { name: 'Medical Emergency', number: '911', description: 'Ambulance and medical aid' },
              { name: 'Disaster Response', number: '+63 32 123 4567', description: '24/7 emergency line' },
            ].map((contact, index) => (
              <div key={index} className="text-center p-4 bg-gray-50 rounded-lg">
                <Phone className="mx-auto mb-3 text-red-600" size={32} />
                <h3 className="font-semibold text-gray-900">{contact.name}</h3>
                <p className="text-2xl font-bold text-red-600 my-2">{contact.number}</p>
                <p className="text-gray-600 text-sm">{contact.description}</p>
              </div>
            ))}
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-gray-800 text-white mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center">
            <p>&copy; 2024 Command Center. Emergency Operations Platform.</p>
            <p className="text-gray-400 mt-2">For authorized personnel only</p>
          </div>
        </div>
      </footer>
    </div>
  );
}