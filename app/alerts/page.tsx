import { Metadata } from 'next';
import { Suspense } from 'react';
import Header from '@/components/organisms/Header/Header';
import Sidebar from '@/components/organisms/Sidebar';
import AlertFeed from '@/components/organisms/AlertFeed';
import AlertStats from '@/components/molecules/AlertStats';
import { fetchAlertsData, fetchIncidentsData } from '@/lib/data';

// ========== SEO METADATA ==========
export const metadata: Metadata = {
  title: 'Alerts & Notifications | Emergency Response System',
  description: 'Real-time emergency alerts, notifications, and warning center for incident monitoring',
  keywords: ['alerts', 'notifications', 'emergency', 'warnings', 'incident alerts', 'real-time'],
  openGraph: {
    title: 'Emergency Alerts Center',
    description: 'Monitor real-time emergency alerts and notifications',
    type: 'website',
  },
};

// ========== DATA FETCHING STRATEGY ==========
// Real-time alerts need fresh data
export const dynamic = 'force-dynamic';
export const revalidate = 10; // Revalidate every 10 seconds

// ========== LOADING COMPONENT ==========
function AlertsLoading() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <div className="flex">
        <Sidebar />
        <main className="flex-1 p-8">
          <div className="animate-pulse">
            <div className="h-8 bg-gray-200 rounded w-1/4 mb-4"></div>
            <div className="h-4 bg-gray-200 rounded w-1/2 mb-8"></div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              {[1, 2, 3, 4].map(i => (
                <div key={i} className="bg-gray-200 rounded-xl h-32"></div>
              ))}
            </div>
            <div className="bg-gray-200 rounded-xl h-96"></div>
          </div>
        </main>
      </div>
    </div>
  );
}

// ========== MAIN COMPONENT ==========
async function AlertsContent() {
  // Fetch data on server
  const [alerts, incidents] = await Promise.all([
    fetchAlertsData(),
    fetchIncidentsData(),
  ]);

  const activeAlerts = alerts.filter(alert => 
    !alert.expiresAt || new Date(alert.expiresAt) > new Date()
  );

  const highPriorityAlerts = alerts.filter(alert => alert.priority === 1);
  const activeIncidents = incidents.filter(inc => 
    inc.status === 'active' || inc.status === 'dispatched'
  );

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <div className="flex">
        <Sidebar />
        
        <main className="flex-1 p-8">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900">Alerts & Notifications</h1>
            <p className="text-gray-600 mt-2">Real-time emergency alerts and incident warnings</p>
          </div>

          {/* Alert Statistics */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <AlertStats
              title="Active Alerts"
              value={activeAlerts.length}
              change={`+${activeAlerts.length}`}
              trend="up"
              icon="alert"
            />
            <AlertStats
              title="High Priority"
              value={highPriorityAlerts.length}
              change={`${highPriorityAlerts.length > 0 ? '+' : ''}${highPriorityAlerts.length}`}
              trend={highPriorityAlerts.length > 0 ? "up" : "down"}
              icon="priority"
            />
            <AlertStats
              title="Linked Incidents"
              value={activeIncidents.length}
              change={`+${activeIncidents.length}`}
              trend="up"
              icon="incident"
            />
            <AlertStats
              title="Avg Response"
              value="4.2m"
              change="-12%"
              trend="down"
              icon="response"
            />
          </div>

          {/* Main Alert Feed */}
          <div className="bg-white rounded-xl shadow-md p-6">
            <div className="flex justify-between items-center mb-6">
              <div>
                <h2 className="text-xl font-semibold text-gray-900">Active Alerts Feed</h2>
                <p className="text-gray-600 text-sm mt-1">
                  Real-time alerts sorted by priority and timestamp
                </p>
              </div>
              <div className="flex space-x-2">
                <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 text-sm font-medium">
                  Send Alert
                </button>
                <button className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 text-sm font-medium">
                  Filter
                </button>
              </div>
            </div>

            <AlertFeed alerts={alerts} />
          </div>

          {/* Alert History */}
          <div className="bg-white rounded-xl shadow-md p-6 mt-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Alert History</h3>
            <div className="space-y-3">
              {alerts.slice(0, 5).map((alert) => (
                <div key={alert.id} className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                  <div>
                    <h4 className="font-medium text-gray-900">{alert.title}</h4>
                    <p className="text-gray-600 text-sm mt-1">{alert.message}</p>
                    <div className="flex items-center space-x-3 mt-2 text-xs text-gray-500">
                      <span>Issued by: {alert.issuedBy}</span>
                      <span>•</span>
                      <span>{new Date(alert.issuedAt).toLocaleString()}</span>
                      <span>•</span>
                      <span className={`px-2 py-1 rounded ${
                        alert.priority === 1 ? 'bg-red-100 text-red-800' :
                        alert.priority === 2 ? 'bg-yellow-100 text-yellow-800' :
                        'bg-blue-100 text-blue-800'
                      }`}>
                        Priority {alert.priority}
                      </span>
                    </div>
                  </div>
                  <button className="text-blue-600 hover:text-blue-800 text-sm font-medium">
                    View Details
                  </button>
                </div>
              ))}
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}

// ========== EXPORT WITH SUSPENSE ==========
export default function AlertsPage() {
  return (
    <Suspense fallback={<AlertsLoading />}>
      <AlertsContent />
    </Suspense>
  );
}