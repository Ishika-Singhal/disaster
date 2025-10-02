import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { AlertTriangle, TrendingUp, MapPin, Clock, Zap, Droplets, CheckCircle, X } from 'lucide-react';
import RiskCard from '../components/RiskCard';
import ForecastChart from '../components/ForecastChart';
// import AlertsPanel from '../components/AlertsPanel';
import { generateDemoData } from '../utils/demoData';

const Dashboard: React.FC = () => {
  const [dashboardData, setDashboardData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [dismissedAlerts, setDismissedAlerts] = useState<string[]>([]);
  const [systemStatus, setSystemStatus] = useState('online');

  useEffect(() => {
    // Simulate API call
    const loadData = async () => {
      setLoading(true);
      await new Promise(resolve => setTimeout(resolve, 1000));
      setDashboardData(generateDemoData.dashboard());
      setLoading(false);
    };

    loadData();
    const interval = setInterval(loadData, 30000); // Refresh every 30 seconds

    return () => clearInterval(interval);
  }, []);

  const handleDismissAlert = (alertId: string) => {
    setDismissedAlerts([...dismissedAlerts, alertId]);
  };

  const handleSystemToggle = () => {
    setSystemStatus(systemStatus === 'online' ? 'maintenance' : 'online');
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Flood Risk Dashboard</h1>
        <p className="mt-2 text-gray-600">Real-time flood detection and risk assessment</p>
      </div>

      {/* Current Risk Status */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <RiskCard
          title="Current Risk Level"
          level={dashboardData.currentRisk.level}
          score={dashboardData.currentRisk.score}
          confidence={dashboardData.currentRisk.confidence}
          icon={AlertTriangle}
        />
        <RiskCard
          title="Areas Monitored"
          level="Active"
          score={dashboardData.areasMonitored}
          confidence={100}
          icon={MapPin}
          variant="info"
        />
        <RiskCard
          title="System Status"
          level="Operational"
          score={dashboardData.systemStatus}
          confidence={dashboardData.systemUptime}
          icon={Zap}
          variant="success"
        />
      </div>

      {/* 7-Day Forecast */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-semibold text-gray-900">7-Day Risk Forecast</h2>
          <div className="flex items-center space-x-2 text-sm text-gray-500">
            <Clock className="h-4 w-4" />
            <span>Updated {new Date().toLocaleTimeString()}</span>
          </div>
        </div>
        <ForecastChart data={dashboardData.forecast} />
      </div>

      {/* Current Conditions & Alerts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Current Weather Conditions */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Current Conditions</h2>
          <div className="space-y-4">
            {dashboardData.currentConditions.map((condition: any, index: number) => (
              <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div className="flex items-center space-x-3">
                  <Droplets className={`h-5 w-5 ${
                    condition.type === 'rainfall' ? 'text-blue-500' : 
                    condition.type === 'temperature' ? 'text-orange-500' : 'text-gray-500'
                  }`} />
                  <span className="font-medium text-gray-900">{condition.name}</span>
                </div>
                <div className="text-right">
                  <div className="font-semibold text-gray-900">{condition.value}</div>
                  <div className="text-xs text-gray-500">{condition.trend}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Active Alerts */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-semibold text-gray-900">Active Alerts</h2>
            <div className="text-sm text-gray-500">
              {dashboardData.alerts.filter((alert: any) => !dismissedAlerts.includes(alert.id)).length} active
            </div>
          </div>
          
          <div className="space-y-4 max-h-96 overflow-y-auto">
            {dashboardData.alerts
              .filter((alert: any) => !dismissedAlerts.includes(alert.id))
              .map((alert: any, index: number) => (
              <div 
                key={alert.id || index} 
                className={`p-4 rounded-lg border-l-4 ${
                  alert.severity === 'Critical' ? 'bg-red-50 border-red-500' :
                  alert.severity === 'High' ? 'bg-orange-50 border-orange-500' :
                  alert.severity === 'Medium' ? 'bg-yellow-50 border-yellow-500' :
                  'bg-blue-50 border-blue-500'
                }`}
              >
                <div className="flex items-start justify-between">
                  <div className="flex items-start space-x-3">
                    <AlertTriangle className={`h-5 w-5 ${
                      alert.severity === 'Critical' ? 'text-red-500' :
                      alert.severity === 'High' ? 'text-orange-500' :
                      alert.severity === 'Medium' ? 'text-yellow-500' :
                      'text-blue-500'
                    }`} />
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
                      className="p-2 text-blue-600 hover:bg-blue-100 rounded-lg transition-colors duration-200"
                      title="View Details"
                    >
                      <CheckCircle className="h-5 w-5" />
                    </Link>
                    <button 
                      className="p-2 text-gray-400 hover:bg-gray-100 rounded-lg transition-colors duration-200"
                      onClick={() => handleDismissAlert(alert.id)}
                      title="Dismiss"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
            
            {dashboardData.alerts.filter((alert: any) => !dismissedAlerts.includes(alert.id)).length === 0 && (
              <div className="text-center text-gray-500 py-8">
                <AlertTriangle className="h-12 w-12 mx-auto text-gray-300 mb-4" />
                <p>No active alerts</p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">Quick Actions</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { name: 'Generate Report', icon: TrendingUp, color: 'blue', path: '/reporting' },
            // { name: 'Update Resources', icon: MapPin, color: 'green', path: '/resources' },
            { name: 'System Control', icon: AlertTriangle, color: 'red', action: handleSystemToggle },
            { name: 'View Map', icon: MapPin, color: 'purple', path: '/map' },
          ].map((action, index) => {
            const Icon = action.icon;
            return action.path ? (
              <Link
                to={action.path}
                key={index}
                className={`p-4 rounded-lg border-2 border-dashed ${
                  action.color === 'blue' ? 'border-blue-200 hover:border-blue-400 hover:bg-blue-50' :
                  action.color === 'green' ? 'border-green-200 hover:border-green-400 hover:bg-green-50' :
                  action.color === 'purple' ? 'border-purple-200 hover:border-purple-400 hover:bg-purple-50' :
                  'border-red-200 hover:border-red-400 hover:bg-red-50'
                } transition-colors duration-200 group block`}
              >
                <Icon className={`h-8 w-8 ${
                  action.color === 'blue' ? 'text-blue-500' :
                  action.color === 'green' ? 'text-green-500' :
                  action.color === 'purple' ? 'text-purple-500' :
                  'text-red-500'
                } mx-auto mb-2 group-hover:scale-110 transition-transform duration-200`} />
                <div className="text-sm font-medium text-gray-700">{action.name}</div>
              </Link>
            ) : (
              <button
                key={index}
                onClick={action.action}
                className={`p-4 rounded-lg border-2 border-dashed ${
                  action.color === 'red' ? 'border-red-200 hover:border-red-400 hover:bg-red-50' :
                  'border-gray-200 hover:border-gray-400 hover:bg-gray-50'
                } transition-colors duration-200 group block w-full`}
              >
                <Icon className={`h-8 w-8 ${
                  action.color === 'red' ? 'text-red-500' : 'text-gray-500'
                } mx-auto mb-2 group-hover:scale-110 transition-transform duration-200`} />
                <div className="text-sm font-medium text-gray-700">
                  {action.name === 'System Control' ? `System: ${systemStatus}` : action.name}
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;