import React, { useState } from 'react';
import { Settings, Database, Wifi, Users, Shield, Bell, Monitor, Activity } from 'lucide-react';
import { generateDemoData } from '../utils/demoData';

const Admin: React.FC = () => {
  const [activeSection, setActiveSection] = useState('system');
  const [simulationMode, setSimulationMode] = useState(true);
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const [systemMetrics, setSystemMetrics] = useState(generateDemoData.admin().systemMetrics);
  const [dataSources, setDataSources] = useState(generateDemoData.admin().dataSources);
  const [users, setUsers] = useState(generateDemoData.admin().users);
  
  const handleRestartServices = () => {
    setSystemMetrics(prev => prev.map(metric => ({
      ...metric,
      percentage: Math.max(10, Math.random() * 100),
      status: Math.random() > 0.8 ? 'Warning' : 'Good'
    })));
  };

  const handleClearCache = () => {
    setSystemMetrics(prev => prev.map(metric => 
      metric.name === 'Memory' ? { ...metric, percentage: 25, status: 'Good' } : metric
    ));
  };

  const handleTestConnection = (sourceName: string) => {
    setDataSources(prev => prev.map(source => 
      source.name === sourceName 
        ? { ...source, status: Math.random() > 0.3 ? 'Connected' : 'Warning', lastUpdate: 'Just now' }
        : source
    ));
  };

  const handleToggleUserStatus = (userName: string) => {
    setUsers(prev => prev.map(user => 
      user.name === userName 
        ? { ...user, status: user.status === 'Active' ? 'Inactive' : 'Active', lastLogin: 'Just now' }
        : user
    ));
  };

  const handleManageAlerts = () => {
    const action = prompt('Alert Management:\n1. Create New Alert\n2. View Alert History\n3. Configure Alert Rules\n4. Test Alert System\n\nEnter number (1-4):', '1');
    const actions = ['Create New Alert', 'View Alert History', 'Configure Alert Rules', 'Test Alert System'];
    if (action && action >= '1' && action <= '4') {
      alert(`${actions[parseInt(action) - 1]} opened`);
    }
  };

  const sections = [
    { id: 'system', name: 'System Status', icon: Monitor },
    { id: 'data', name: 'Data Sources', icon: Database },
    { id: 'users', name: 'User Management', icon: Users },
    { id: 'security', name: 'Security', icon: Shield },
    { id: 'notifications', name: 'Notifications', icon: Bell },
    { id: 'simulation', name: 'Simulation', icon: Activity },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">System Administration</h1>
        <p className="mt-2 text-gray-600">Manage data sources, system settings, and user permissions</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Navigation Sidebar */}
        <div className="lg:col-span-1 h-screen">
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
            <nav className="space-y-2">
              {sections.map((section) => {
                const Icon = section.icon;
                return (
                  <button
                    key={section.id}
                    onClick={() => setActiveSection(section.id)}
                    className={`w-full flex items-center space-x-3 px-3 py-2 rounded-lg transition-colors duration-200 ${
                      activeSection === section.id
                        ? 'bg-blue-100 text-blue-700 border border-blue-300'
                        : 'hover:bg-gray-50 text-gray-700'
                    }`}
                  >
                    <Icon className="h-5 w-5" />
                    <span>{section.name}</span>
                  </button>
                );
              })}
            </nav>
          </div>
        </div>

        {/* Main Content */}
        <div className="lg:col-span-3 space-y-6">
          {activeSection === 'system' && (
            <div className="space-y-6">
              {/* System Overview */}
              <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">System Overview</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {systemMetrics.map((metric: any, index: number) => (
                    <div key={index} className="p-4 bg-gray-50 rounded-lg">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-gray-600">{metric.name}</span>
                        <span className={`text-lg font-bold ${
                          metric.status === 'Good' ? 'text-green-600' :
                          metric.status === 'Warning' ? 'text-yellow-600' : 'text-red-600'
                        }`}>
                          {metric.value}
                        </span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div 
                          className={`h-2 rounded-full ${
                            metric.status === 'Good' ? 'bg-green-500' :
                            metric.status === 'Warning' ? 'bg-yellow-500' : 'bg-red-500'
                          }`}
                          style={{ width: `${metric.percentage}%` }}
                        ></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* System Actions */}
              <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">System Actions</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {[
                    { name: 'Restart Services', description: 'Restart all system services', color: 'blue', action: handleRestartServices },
                    { name: 'Clear Cache', description: 'Clear system cache', color: 'yellow', action: handleClearCache },
                    { name: 'Generate Backup', description: 'Create system backup', color: 'green' },
                  ].map((action, index) => (
                    <button
                      key={index}
                      onClick={action.action || (() => {})}
                      className={`p-4 text-left border ${
                        action.color === 'blue' ? 'border-blue-200 hover:bg-blue-50' :
                        action.color === 'yellow' ? 'border-yellow-200 hover:bg-yellow-50' :
                        'border-green-200 hover:bg-green-50'
                      } rounded-lg transition-colors duration-200`}
                    >
                      <div className="font-medium text-gray-900">{action.name}</div>
                      <div className="text-sm text-gray-500 mt-1">{action.description}</div>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeSection === 'data' && (
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Data Source Management</h3>
              <div className="space-y-4">
                {dataSources.map((source: any, index: number) => (
                  <div key={index} className="border border-gray-200 rounded-lg p-4">
                    <div className="flex items-center justify-between mb-4">
                      <div>
                        <div className="font-medium text-gray-900">{source.name}</div>
                        <div className="text-sm text-gray-500">{source.type}</div>
                      </div>
                      <div className="flex items-center space-x-2">
                        <div className={`w-3 h-3 rounded-full ${
                          source.status === 'Connected' ? 'bg-green-500' :
                          source.status === 'Warning' ? 'bg-yellow-500' : 'bg-red-500'
                        }`}></div>
                        <span className="text-sm text-gray-600">{source.status}</span>
                      </div>
                    </div>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                      <div>
                        <span className="text-gray-500">Priority:</span>
                        <span className="ml-2 font-medium">{source.priority}</span>
                      </div>
                      <div>
                        <span className="text-gray-500">Last Update:</span>
                        <span className="ml-2 font-medium">{source.lastUpdate}</span>
                      </div>
                      <div>
                        <span className="text-gray-500">Uptime:</span>
                        <span className="ml-2 font-medium">{source.uptime}</span>
                      </div>
                      <div>
                        <span className="text-gray-500">Latency:</span>
                        <span className="ml-2 font-medium">{source.latency}ms</span>
                      </div>
                    </div>
                    <div className="flex items-center space-x-4 mt-4">
                      <button 
                        onClick={() => handleTestConnection(source.name)}
                        className="px-3 py-2 text-sm bg-blue-50 text-blue-600 rounded-lg hover:bg-blue-100 transition-colors duration-200"
                      >
                        Test Connection
                      </button>
                      <button 
                        onClick={() => setActiveSection('system')}
                        className="px-3 py-2 text-sm bg-gray-50 text-gray-600 rounded-lg hover:bg-gray-100 transition-colors duration-200"
                      >
                        Configure
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeSection === 'users' && (
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-gray-900">User Management</h3>
                <button 
                  onClick={() => {
                    const newUser = {
                      name: 'New User',
                      email: 'newuser@floodai.gov',
                      role: 'Responder',
                      status: 'Active',
                      lastLogin: 'Never'
                    };
                    setUsers([...users, newUser]);
                  }}
                  className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors duration-200"
                >
                  Add User
                </button>
              </div>
              <div className="space-y-4">
                {users.map((user: any, index: number) => (
                  <div key={index} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                    <div className="flex items-center space-x-4">
                      <div className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center text-white font-medium">
                        {user.name.charAt(0)}
                      </div>
                      <div>
                        <div className="font-medium text-gray-900">{user.name}</div>
                        <div className="text-sm text-gray-500">{user.email}</div>
                      </div>
                    </div>
                    <div className="flex items-center space-x-4">
                      <span className={`px-2 py-1 text-xs rounded-full ${
                        user.role === 'Admin' ? 'bg-red-100 text-red-800' :
                        user.role === 'Manager' ? 'bg-blue-100 text-blue-800' :
                        'bg-green-100 text-green-800'
                      }`}>
                        {user.role}
                      </span>
                      <span className={`px-2 py-1 text-xs rounded-full ${
                        user.status === 'Active' ? 'bg-green-100 text-green-800' :
                        'bg-gray-100 text-gray-800'
                      }`}>
                        {user.status}
                      </span>
                      <button 
                        onClick={() => handleToggleUserStatus(user.name)}
                        className="text-blue-600 hover:text-blue-800 text-sm"
                      >
                        Toggle Status
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeSection === 'notifications' && (
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Notification Settings</h3>
              <div className="space-y-6">
                <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                  <div>
                    <div className="font-medium text-gray-900">Email Notifications</div>
                    <div className="text-sm text-gray-500">Send email alerts for critical events</div>
                  </div>
                  <button
                    onClick={() => setNotificationsEnabled(!notificationsEnabled)}
                    className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors duration-200 ${
                      notificationsEnabled ? 'bg-green-500' : 'bg-gray-300'
                    }`}
                  >
                    <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform duration-200 ${
                      notificationsEnabled ? 'translate-x-6' : 'translate-x-1'
                    }`} />
                  </button>
                </div>
                
                <div className="space-y-4">
                  {generateDemoData.admin().notificationSettings.map((setting: any, index: number) => (
                    <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                      <div>
                        <div className="font-medium text-gray-900">{setting.type}</div>
                        <div className="text-sm text-gray-500">{setting.description}</div>
                      </div>
                      <div className="flex items-center space-x-2">
                        <span className="text-sm text-gray-600">{setting.frequency}</span>
                        <button 
                          onClick={() => setNotificationsEnabled(!notificationsEnabled)}
                          className="text-blue-600 hover:text-blue-800 text-sm"
                        >
                          Toggle
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeSection === 'simulation' && (
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Simulation Controls</h3>
              <div className="space-y-6">
                <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                  <div>
                    <div className="font-medium text-gray-900">Simulation Mode</div>
                    <div className="text-sm text-gray-500">Generate synthetic data when real-time data is unavailable</div>
                  </div>
                  <button
                    onClick={() => setSimulationMode(!simulationMode)}
                    className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors duration-200 ${
                      simulationMode ? 'bg-green-500' : 'bg-gray-300'
                    }`}
                  >
                    <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform duration-200 ${
                      simulationMode ? 'translate-x-6' : 'translate-x-1'
                    }`} />
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {[
                    { name: 'Generate Flood Scenario', description: 'Create synthetic flood data', color: 'blue', action: () => setSimulationMode(true) },
                    { name: 'Weather Simulation', description: 'Generate weather patterns', color: 'green', action: () => setSimulationMode(!simulationMode) },
                    { name: 'Emergency Drill', description: 'Simulate emergency response', color: 'orange', action: () => setActiveSection('system') },
                    { name: 'Reset All Data', description: 'Clear all simulated data', color: 'red', action: () => {
                      setSystemMetrics(generateDemoData.admin().systemMetrics);
                      setDataSources(generateDemoData.admin().dataSources);
                    }},
                  ].map((action, index) => (
                    <button
                      key={index}
                      onClick={action.action}
                      className={`p-4 text-left border ${
                        action.color === 'blue' ? 'border-blue-200 hover:bg-blue-50' :
                        action.color === 'green' ? 'border-green-200 hover:bg-green-50' :
                        action.color === 'orange' ? 'border-orange-200 hover:bg-orange-50' :
                        'border-red-200 hover:bg-red-50'
                      } rounded-lg transition-colors duration-200`}
                    >
                      <div className="font-medium text-gray-900">{action.name}</div>
                      <div className="text-sm text-gray-500 mt-1">{action.description}</div>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Admin;