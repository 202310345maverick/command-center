'use client';

import { useState } from 'react';
import { Users, Phone, MapPin, Clock, Filter } from 'lucide-react';
import { personnelData } from '@/lib/data';
import { formatTime, getStatusColor } from '@/lib/utils';

export default function PersonnelTracker() {
  const [filter, setFilter] = useState<'all' | 'available' | 'busy' | 'on-mission'>('all');
  const [searchTerm, setSearchTerm] = useState('');

  const filteredPersonnel = personnelData.filter(person => {
    const matchesFilter = filter === 'all' || person.status === filter;
    const matchesSearch = person.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         person.role.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  const statusCounts = {
    all: personnelData.length,
    available: personnelData.filter(p => p.status === 'available').length,
    busy: personnelData.filter(p => p.status === 'busy').length,
    'on-mission': personnelData.filter(p => p.status === 'on-mission').length,
  };

  const getRoleColor = (role: string) => {
    const colors = {
      operator: 'bg-blue-100 text-blue-800',
      responder: 'bg-red-100 text-red-800',
      medical: 'bg-green-100 text-green-800',
      security: 'bg-purple-100 text-purple-800',
      technical: 'bg-orange-100 text-orange-800',
    };
    return colors[role as keyof typeof colors] || 'bg-gray-100 text-gray-800';
  };

  return (
    <div className="bg-white rounded-xl shadow-md p-6">
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-lg font-semibold text-gray-900 flex items-center space-x-2">
          <Users className="text-blue-600" size={20} />
          <span>Personnel Tracker</span>
        </h3>
        <div className="text-sm text-gray-600">
          Total: <span className="font-semibold">{personnelData.length}</span> personnel
        </div>
      </div>

      {/* Filters and Search */}
      <div className="flex flex-col sm:flex-row gap-4 mb-6">
        <div className="flex-1">
          <div className="relative">
            <input
              type="text"
              placeholder="Search personnel..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
            <Users className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={16} />
          </div>
        </div>
        <div className="flex space-x-2">
          {(['all', 'available', 'busy', 'on-mission'] as const).map((status) => (
            <button
              key={status}
              onClick={() => setFilter(status)}
              className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                filter === status
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {status.replace('-', ' ')} ({statusCounts[status]})
            </button>
          ))}
        </div>
      </div>

      {/* Personnel Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredPersonnel.map((person) => (
          <div
            key={person.id}
            className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow"
          >
            <div className="flex justify-between items-start mb-3">
              <div>
                <h4 className="font-semibold text-gray-900">{person.name}</h4>
                <span className={`inline-block px-2 py-1 rounded-full text-xs font-medium ${getRoleColor(person.role)}`}>
                  {person.role}
                </span>
              </div>
              <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(person.status)}`}>
                {person.status.replace('-', ' ')}
              </span>
            </div>

            <div className="space-y-2 text-sm text-gray-600">
              <div className="flex items-center space-x-2">
                <MapPin size={14} />
                <span>{person.location}</span>
              </div>
              <div className="flex items-center space-x-2">
                <Phone size={14} />
                <span>{person.contact}</span>
              </div>
              <div className="flex items-center space-x-2">
                <Clock size={14} />
                <span>Last update: {formatTime(person.lastUpdate)}</span>
              </div>
            </div>

            {/* Skills */}
            <div className="mt-3">
              <div className="flex flex-wrap gap-1">
                {person.skills.slice(0, 3).map((skill, index) => (
                  <span
                    key={index}
                    className="px-2 py-1 bg-gray-100 text-gray-700 rounded text-xs"
                  >
                    {skill}
                  </span>
                ))}
                {person.skills.length > 3 && (
                  <span className="px-2 py-1 bg-gray-100 text-gray-700 rounded text-xs">
                    +{person.skills.length - 3} more
                  </span>
                )}
              </div>
            </div>

            {/* Actions */}
            <div className="mt-4 flex space-x-2">
              <button className="flex-1 bg-blue-600 text-white py-2 px-3 rounded text-sm hover:bg-blue-700 transition-colors">
                Contact
              </button>
              <button className="flex-1 bg-gray-600 text-white py-2 px-3 rounded text-sm hover:bg-gray-700 transition-colors">
                Details
              </button>
            </div>
          </div>
        ))}
      </div>

      {filteredPersonnel.length === 0 && (
        <div className="text-center py-8 text-gray-500">
          <Users size={48} className="mx-auto mb-4 text-gray-300" />
          <p>No personnel found matching your criteria</p>
        </div>
      )}
    </div>
  );
}