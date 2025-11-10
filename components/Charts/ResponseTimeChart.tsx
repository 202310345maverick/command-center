'use client';

import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const responseTimeData = [
  { time: '06:00', response: 4.2 },
  { time: '08:00', response: 5.1 },
  { time: '10:00', response: 6.8 },
  { time: '12:00', response: 5.5 },
  { time: '14:00', response: 4.9 },
  { time: '16:00', response: 7.2 },
  { time: '18:00', response: 6.1 },
  { time: '20:00', response: 5.8 },
  { time: '22:00', response: 4.5 },
];

export default function ResponseTimeChart() {
  return (
    <div className="bg-white rounded-xl shadow-md p-6">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">Response Time Trends</h3>
      <div className="h-80">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={responseTimeData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis 
              dataKey="time" 
              tick={{ fontSize: 12 }}
            />
            <YAxis 
              label={{ value: 'Minutes', angle: -90, position: 'insideLeft' }}
              tick={{ fontSize: 12 }}
            />
            <Tooltip 
              formatter={(value) => [`${value} minutes`, 'Response Time']}
              labelFormatter={(label) => `Time: ${label}`}
            />
            <Line 
              type="monotone" 
              dataKey="response" 
              stroke="#3B82F6" 
              strokeWidth={3}
              dot={{ fill: '#3B82F6', strokeWidth: 2, r: 4 }}
              activeDot={{ r: 6, fill: '#1D4ED8' }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
      <div className="mt-4 grid grid-cols-3 gap-4 text-center">
        <div>
          <div className="text-2xl font-bold text-green-600">4.2m</div>
          <div className="text-gray-600 text-sm">Best Today</div>
        </div>
        <div>
          <div className="text-2xl font-bold text-blue-600">5.8m</div>
          <div className="text-gray-600 text-sm">Average</div>
        </div>
        <div>
          <div className="text-2xl font-bold text-red-600">7.2m</div>
          <div className="text-gray-600 text-sm">Worst Today</div>
        </div>
      </div>
    </div>
  );
}