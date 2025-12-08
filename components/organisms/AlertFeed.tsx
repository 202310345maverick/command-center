'use client';

interface Alert {
  id: string;
  type: string;
  title: string;
  message: string;
  priority: number;
  issuedBy: string;
  issuedAt: Date;
  expiresAt?: Date;
}

interface AlertFeedProps {
  alerts: Alert[];
}

export default function AlertFeed({ alerts = [] }: AlertFeedProps) {
  // Safe handling of alerts
  const safeAlerts = Array.isArray(alerts) ? alerts : [];
  
  const getPriorityColor = (priority: number) => {
    switch (priority) {
      case 1: return 'bg-red-50 border-red-200';
      case 2: return 'bg-yellow-50 border-yellow-200';
      case 3: return 'bg-blue-50 border-blue-200';
      default: return 'bg-gray-50 border-gray-200';
    }
  };

  const getPriorityText = (priority: number) => {
    switch (priority) {
      case 1: return 'High';
      case 2: return 'Medium';
      case 3: return 'Low';
      default: return 'Info';
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type.toLowerCase()) {
      case 'emergency': return '🔴';
      case 'warning': return '🟡';
      case 'info': return '🔵';
      default: return '⚪';
    }
  };

  return (
    <div className="space-y-3">
      {safeAlerts.length === 0 ? (
        <div className="text-center py-8 text-gray-500">
          <div className="text-4xl mb-4">📭</div>
          <p>No active alerts</p>
          <p className="text-sm mt-2">All systems normal</p>
        </div>
      ) : (
        safeAlerts.map((alert) => (
          <div
            key={alert.id}
            className={`border rounded-lg p-4 ${getPriorityColor(alert.priority)}`}
          >
            <div className="flex items-start justify-between">
              <div className="flex items-start space-x-3">
                <div className="text-2xl mt-1">{getTypeIcon(alert.type)}</div>
                <div>
                  <div className="flex items-center space-x-2 mb-1">
                    <h4 className="font-semibold text-gray-900">{alert.title}</h4>
                    <span className={`px-2 py-1 rounded text-xs font-medium ${
                      alert.priority === 1 ? 'bg-red-100 text-red-800' :
                      alert.priority === 2 ? 'bg-yellow-100 text-yellow-800' :
                      'bg-blue-100 text-blue-800'
                    }`}>
                      {getPriorityText(alert.priority)}
                    </span>
                  </div>
                  <p className="text-gray-600 text-sm">{alert.message}</p>
                  <div className="flex items-center space-x-3 mt-2 text-xs text-gray-500">
                    <span>By: {alert.issuedBy}</span>
                    <span>•</span>
                    <span>
                      {new Date(alert.issuedAt).toLocaleTimeString([], {
                        hour: '2-digit',
                        minute: '2-digit'
                      })}
                    </span>
                  </div>
                </div>
              </div>
              <button className="text-gray-400 hover:text-gray-600">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
          </div>
        ))
      )}
    </div>
  );
}