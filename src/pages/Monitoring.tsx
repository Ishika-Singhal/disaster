import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Activity, Satellite, Wifi, AlertTriangle, CheckCircle, RefreshCw, Bell } from 'lucide-react';
import { generateDemoData } from '../utils/demoData';

const Monitoring: React.FC = () => {
  const navigate = useNavigate();
  const [monitoringData, setMonitoringData] = useState<any>(null);
  const [liveUpdates, setLiveUpdates] = useState(true);
  const [lastUpdate, setLastUpdate] = useState(new Date());
  const [acknowledgedAlerts, setAcknowledgedAlerts] = useState<string[]>([]);
  const [dismissedAlerts, setDismissedAlerts] = useState<string[]>([]);

  useEffect(() => {
    const loadData = () => {
      setMonitoringData(generateDemoData.monitoring());
      setLastUpdate(new Date());
    };

    loadData();
    
    if (liveUpdates) {
      const interval = setInterval(loadData, 5000);
      return () => clearInterval(interval);
    }
  }, [liveUpdates]);

  const handleManualRefresh = () => {
    setMonitoringData(generateDemoData.monitoring());
    setLastUpdate(new Date());
  };

  const handleToggleLiveUpdates = () => {
    setLiveUpdates(!liveUpdates);
  };

  const handleAcknowledgeAlert = (alertTitle: string) => {
    setAcknowledgedAlerts([...acknowledgedAlerts, alertTitle]);
  };

  const handleDismissAlert = (alertTitle: string) => {
    setDismissedAlerts([...dismissedAlerts, alertTitle]);
  };

  const handleViewSatelliteImagery = (satellite: string, region: string) => {
    // Simulate loading satellite imagery
    navigate('/map');
  };

  const handleManageAlerts = () => {
    navigate('/admin');
  };

  if (!monitoringData) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Real-time Monitoring</h1>
          <p className="mt-2 text-gray-600">Live data feeds, satellite imagery, and system alerts</p>
        </div>
        
        <div className="flex items-center space-x-4 mt-4 md:mt-0">
          <div className="flex items-center space-x-2">
            <label className="text-sm text-gray-600">Live Updates</label>
            <button
              onClick={handleToggleLiveUpdates}
              className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors duration-200 ${
                liveUpdates ? 'bg-green-500' : 'bg-gray-300'
              }`}
            >
              <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform duration-200 ${
                liveUpdates ? 'translate-x-6' : 'translate-x-1'
              }`} />
            </button>
          </div>
          <button 
            onClick={handleManualRefresh}
            className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors duration-200"
          >
            <RefreshCw className="h-5 w-5" />
            <span>Refresh</span>
          </button>
        </div>
      </div>

      {/* System Status */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-semibold text-gray-900">System Status</h2>
          <div className="flex items-center space-x-2 text-sm text-gray-500">
            <Activity className="h-4 w-4" />
            <span>Last updated: {lastUpdate.toLocaleTimeString()}</span>
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {monitoringData.systemStatus.map((system: any, index: number) => {
            const Icon = system.type === 'satellite' ? Satellite : 
                        system.type === 'network' ? Wifi : Activity;
            return (
              <div key={index} className="flex items-center space-x-4 p-4 bg-gray-50 rounded-lg">
                <Icon className={`h-8 w-8 ${
                  system.status === 'online' ? 'text-green-500' : 
                  system.status === 'warning' ? 'text-yellow-500' : 'text-red-500'
                }`} />
                <div>
                  <div className="font-medium text-gray-900">{system.name}</div>
                  <div className="text-sm text-gray-500">{system.description}</div>
                  <div className={`text-xs font-medium mt-1 ${
                    system.status === 'online' ? 'text-green-600' : 
                    system.status === 'warning' ? 'text-yellow-600' : 'text-red-600'
                  }`}>
                    {system.status.toUpperCase()} • {system.uptime}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Live Data Feeds */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Weather Data Stream */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200">
          <div className="p-6 border-b border-gray-200">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold text-gray-900">Live Weather Data</h3>
              <div className={`w-3 h-3 rounded-full ${liveUpdates ? 'bg-green-500 animate-pulse' : 'bg-gray-300'}`}></div>
            </div>
          </div>
          <div className="p-6">
            <div className="space-y-4">
              {monitoringData.weatherData.map((data: any, index: number) => (
                <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div>
                onClick={handleManageAlerts}
                    <div className="font-medium text-gray-900">{data.location}</div>
                    <div className="text-sm text-gray-500">{data.timestamp}</div>
                  </div>
                  <div className="text-right">
                    <div className="font-semibold text-gray-900">{data.value}</div>
                    <div className="text-sm text-gray-500">{data.parameter}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Satellite Imagery */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200">
          <div className="p-6 border-b border-gray-200">
            <h3 className="text-lg font-semibold text-gray-900">Satellite Imagery</h3>
          </div>
          <div className="p-6">
            <div className="space-y-4">
              {monitoringData.satelliteUpdates.map((update: any, index: number) => (
                <div key={index} className="border border-gray-200 rounded-lg p-4">
                  <div className="flex items-center justify-between mb-2">
                    <div className="font-medium text-gray-900">{update.satellite}</div>
                    <div className={`px-2 py-1 text-xs rounded-full ${
                      update.status === 'Available' ? 'bg-green-100 text-green-800' :
                      update.status === 'Processing' ? 'bg-yellow-100 text-yellow-800' :
                      'bg-red-100 text-red-800'
                    }`}>
                      {update.status}
                    </div>
                  </div>
                  <div className="text-sm text-gray-600 mb-2">{update.region}</div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-500">Resolution: {update.resolution}</span>
                    <span className="text-gray-500">{update.timestamp}</span>
                  </div>
                  <button
                    onClick={() => handleViewSatelliteImagery(update.satellite, update.region)}
                    className="w-full mt-3 px-3 py-2 bg-blue-50 text-blue-600 rounded-lg hover:bg-blue-100 transition-colors duration-200 text-sm font-medium"
                  >
                    View Imagery
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Active Alerts */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200">
        <div className="p-6 border-b border-gray-200">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold text-gray-900">Active Alerts</h3>
            <button 
              onClick={() => {
                const action = prompt('Alert Management:\n1. Create New Alert\n2. View Alert History\n3. Configure Alert Rules\n4. Test Alert System\n\nEnter number (1-4):', '1');
                const actions = ['Create New Alert', 'View Alert History', 'Configure Alert Rules', 'Test Alert System'];
                if (action && action >= '1' && action <= '4') {
                  alert(`${actions[parseInt(action) - 1]} opened`);
                }
              }}
              className="flex items-center space-x-2 text-blue-600 hover:text-blue-800 text-sm font-medium"
            >
              <Bell className="h-4 w-4" />
              <span>Manage Alerts</span>
            </button>
          </div>
        </div>
        <div className="p-6">
          <div className="space-y-4">
            {monitoringData.activeAlerts
              .filter((alert: any) => !dismissedAlerts.includes(alert.title))
              .map((alert: any, index: number) => (
              <div key={index} className={`p-4 rounded-lg border-l-4 ${
                alert.severity === 'Critical' ? 'bg-red-50 border-red-500' :
                alert.severity === 'High' ? 'bg-orange-50 border-orange-500' :
                alert.severity === 'Medium' ? 'bg-yellow-50 border-yellow-500' :
                'bg-blue-50 border-blue-500'
              }`}>
                <div className="flex items-start justify-between">
                  <div>
                    <div className="flex items-center space-x-2">
                      <AlertTriangle className={`h-5 w-5 ${
                        alert.severity === 'Critical' ? 'text-red-500' :
                        alert.severity === 'High' ? 'text-orange-500' :
                        alert.severity === 'Medium' ? 'text-yellow-500' :
                        'text-blue-500'
                      }`} />
                      <span className="font-medium text-gray-900">{alert.title}</span>
                    </div>
                    <div className="text-sm text-gray-600 mt-1">{alert.description}</div>
                    <div className="flex items-center space-x-4 mt-2 text-sm text-gray-500">
                      <span>Location: {alert.location}</span>
                      <span>Time: {alert.timestamp}</span>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <button
                      onClick={() => handleAcknowledgeAlert(alert.title)}
                      className={`p-2 rounded-lg transition-colors duration-200 ${
                        acknowledgedAlerts.includes(alert.title)
                          ? 'text-green-800 bg-green-100'
                          : 'text-green-600 hover:bg-green-100'
                      }`}
                      title="Acknowledge"
                      disabled={acknowledgedAlerts.includes(alert.title)}
                    >
                      <CheckCircle className="h-5 w-5" />
                    </button>
                    <button
                      onClick={() => handleDismissAlert(alert.title)}
                      className="p-2 text-gray-400 hover:bg-gray-100 rounded-lg transition-colors duration-200"
                      title="Dismiss"
                    >
                      ×
                    </button>
                  </div>
                </div>
              </div>
            ))}
            
            {monitoringData.activeAlerts.filter((alert: any) => !dismissedAlerts.includes(alert.title)).length === 0 && (
              <div className="text-center text-gray-500 py-8">
                <AlertTriangle className="h-12 w-12 mx-auto text-gray-300 mb-4" />
                <p>No active alerts</p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Data Sources Health */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Data Sources Health</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {monitoringData.dataSources.map((source: any, index: number) => (
            <div key={index} className="p-4 border border-gray-200 rounded-lg">
              <div className="flex items-center justify-between mb-2">
                <span className="font-medium text-gray-900">{source.name}</span>
                <div className={`w-3 h-3 rounded-full ${
                  source.health === 'Excellent' ? 'bg-green-500' :
                  source.health === 'Good' ? 'bg-yellow-500' : 'bg-red-500'
                }`}></div>
              </div>
              <div className="text-sm text-gray-600 mb-1">Health: {source.health}</div>
              <div className="text-sm text-gray-600">Latency: {source.latency}ms</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Monitoring;