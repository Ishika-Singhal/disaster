import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { AlertTriangle, Clock, MapPin, X } from 'lucide-react';

interface Alert {
  id: string;
  title: string;
  description: string;
  severity: string;
  location: string;
  timestamp: string;
  type: string;
}

interface AlertsPanelProps {
  alerts: Alert[];
}

const AlertsPanel: React.FC<AlertsPanelProps> = ({ alerts }) => {
  const [dismissedAlerts, setDismissedAlerts] = useState<string[]>([]);

  const handleDismissAlert = (alertId: string) => {
    setDismissedAlerts([...dismissedAlerts, alertId]);
  };

  const visibleAlerts = alerts.filter(alert => !dismissedAlerts.includes(alert.id));

  const getSeverityColor = (severity: string) => {
    switch (severity.toLowerCase()) {
      case 'critical': return 'bg-red-100 border-red-500 text-red-800';
      case 'high': return 'bg-orange-100 border-orange-500 text-orange-800';
      case 'medium': return 'bg-yellow-100 border-yellow-500 text-yellow-800';
      case 'low': return 'bg-blue-100 border-blue-500 text-blue-800';
      default: return 'bg-gray-100 border-gray-500 text-gray-800';
    }
  };

  const getSeverityIcon = (severity: string) => {
    return <AlertTriangle className={`h-5 w-5 ${
      severity.toLowerCase() === 'critical' ? 'text-red-500' :
      severity.toLowerCase() === 'high' ? 'text-orange-500' :
      severity.toLowerCase() === 'medium' ? 'text-yellow-500' :
      'text-blue-500'
    }`} />;
  };

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-semibold text-gray-900">Active Alerts</h2>
        <div className="text-sm text-gray-500">{visibleAlerts.length} active</div>
      </div>
      
      <div className="space-y-4 max-h-96 overflow-y-auto">
        {visibleAlerts.map((alert, index) => (
          <div 
            key={alert.id || index} 
            className={`p-4 rounded-lg border-l-4 ${getSeverityColor(alert.severity)}`}
          >
            <div className="flex items-start justify-between">
              <div className="flex items-start space-x-3">
                {getSeverityIcon(alert.severity)}
                <div>
                  <h4 className="font-semibold mb-1">{alert.title}</h4>
                  <p className="text-sm mb-2">{alert.description}</p>
                  <div className="flex items-center space-x-4 text-xs">
                    <div className="flex items-center space-x-1">
                      <MapPin className="h-3 w-3" />
                      <span>{alert.location}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Clock className="h-3 w-3" />
                      <span>{alert.timestamp}</span>
                    </div>
                  </div>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <Link
                  to="/monitoring"
                  className="text-blue-600 hover:text-blue-800 transition-colors duration-200 text-sm"
                >
                  View Details
                </Link>
                <button 
                  className="text-gray-400 hover:text-gray-600 transition-colors duration-200"
                  onClick={() => handleDismissAlert(alert.id)}
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        ))}
        
        {visibleAlerts.length === 0 && (
          <div className="text-center text-gray-500 py-8">
            <AlertTriangle className="h-12 w-12 mx-auto text-gray-300 mb-4" />
            <p>No active alerts</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default AlertsPanel;