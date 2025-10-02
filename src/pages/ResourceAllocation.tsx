import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Users, Truck, MapPin, Route, Package, AlertCircle, CheckCircle } from 'lucide-react';
import { generateDemoData } from '../utils/demoData';

const ResourceAllocation: React.FC = () => {
  const navigate = useNavigate();
  const [resourceData, setResourceData] = useState<any>(null);
  const [selectedPlan, setSelectedPlan] = useState('current');
  const [optimizing, setOptimizing] = useState(false);
  const [teamStatuses, setTeamStatuses] = useState<{[key: string]: string}>({});
  const [routeOptimized, setRouteOptimized] = useState(false);

  useEffect(() => {
    const data = generateDemoData.resources();
    setResourceData(data);
    // Initialize team statuses
    const statuses: {[key: string]: string} = {};
    data.responseTeams.forEach((team: any) => {
      statuses[team.name] = team.status;
    });
    setTeamStatuses(statuses);
  }, []);

  const handleOptimizeRoutes = async () => {
    setOptimizing(true);
    await new Promise(resolve => setTimeout(resolve, 2000));
    setOptimizing(false);
    setRouteOptimized(true);
    // Update route efficiency data
    if (resourceData) {
      const updatedData = {
        ...resourceData,
        routeEfficiency: resourceData.routeEfficiency.map((route: any) => ({
          ...route,
          improvement: `${Math.min(35, parseInt(route.improvement.replace('%', '')) + 5)}%`
        }))
      };
      setResourceData(updatedData);
    }
  };

  const handleContactTeam = (teamName: string) => {
    const currentStatus = teamStatuses[teamName];
    const newStatus = currentStatus === 'Available' ? 'Deployed' : 
                     currentStatus === 'Deployed' ? 'Maintenance' : 'Available';
    setTeamStatuses({
      ...teamStatuses,
      [teamName]: newStatus
    });
  };

  const handleGenerateReport = (reportType: string) => {
    switch (reportType) {
      case 'Resource Summary':
        navigate('/reporting');
        break;
      case 'Deployment Status':
        navigate('/monitoring');
        break;
      case 'Cost Analysis':
        navigate('/insights');
        break;
      case 'Performance Metrics':
        navigate('/admin');
        break;
    }
  };

  if (!resourceData) {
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
          <h1 className="text-3xl font-bold text-gray-900">Resource Allocation</h1>
          <p className="mt-2 text-gray-600">AI-optimized distribution plans and emergency response coordination</p>
        </div>
        
        <div className="flex items-center space-x-4 mt-4 md:mt-0">
          <button 
            onClick={handleOptimizeRoutes}
            disabled={optimizing}
            className="flex items-center space-x-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors duration-200 disabled:opacity-50"
          >
            <Route className="h-5 w-5" />
            <span>{optimizing ? 'Optimizing...' : 'Optimize Routes'}</span>
          </button>
          <button 
            onClick={() => {
              handleGenerateReport('Resource Summary');
            }}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors duration-200"
          >
            Generate Report
          </button>
        </div>
      </div>

      {/* Optimization Status */}
      {routeOptimized && (
        <div className="bg-green-50 border border-green-200 rounded-lg p-4">
          <div className="flex items-center space-x-2">
            <CheckCircle className="h-5 w-5 text-green-600" />
            <span className="text-green-800 font-medium">Routes optimized successfully! Average efficiency improved by 18%.</span>
          </div>
        </div>
      )}

      {/* Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {resourceData.overview.map((item: any, index: number) => {
          const Icon = item.icon === 'users' ? Users : 
                     item.icon === 'truck' ? Truck : 
                     item.icon === 'package' ? Package : MapPin;
          return (
            <div key={index} className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">{item.title}</p>
                  <p className="text-2xl font-bold text-gray-900">{item.value}</p>
                </div>
                <Icon className={`h-8 w-8 ${item.color}`} />
              </div>
              <div className="mt-2">
                <span className={`text-sm ${item.change.includes('+') ? 'text-green-600' : 'text-red-600'}`}>
                  {item.change}
                </span>
                <span className="text-sm text-gray-500"> vs last week</span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Distribution Plans */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Current Distribution Plan */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200">
          <div className="p-6 border-b border-gray-200">
            <h3 className="text-lg font-semibold text-gray-900">Current Distribution Plan</h3>
            <p className="text-sm text-gray-500">AI-recommended resource allocation</p>
          </div>
          <div className="p-6">
            <div className="space-y-4">
              {resourceData.distributionPlan.map((plan: any, index: number) => (
                <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <div className={`w-3 h-3 rounded-full ${
                      plan.priority === 'High' ? 'bg-red-500' :
                      plan.priority === 'Medium' ? 'bg-yellow-500' : 'bg-green-500'
                    }`}></div>
                    <div>
                      <div className="font-medium text-gray-900">{plan.location}</div>
                      <div className="text-sm text-gray-500">{plan.resources}</div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-sm font-medium text-gray-900">{plan.eta}</div>
                    <div className={`text-xs px-2 py-1 rounded-full ${
                      plan.status === 'In Progress' ? 'bg-blue-100 text-blue-800' :
                      plan.status === 'Completed' ? 'bg-green-100 text-green-800' :
                      'bg-gray-100 text-gray-800'
                    }`}>
                      {plan.status}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Supply Centers */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200">
          <div className="p-6 border-b border-gray-200">
            <h3 className="text-lg font-semibold text-gray-900">Supply Centers</h3>
            <p className="text-sm text-gray-500">Distribution hubs and inventory levels</p>
          </div>
          <div className="p-6">
            <div className="space-y-4">
              {resourceData.supplyCenters.map((center: any, index: number) => (
                <div key={index} className="border border-gray-200 rounded-lg p-4">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center space-x-2">
                      <Package className="h-5 w-5 text-blue-500" />
                      <span className="font-medium text-gray-900">{center.name}</span>
                    </div>
                    <div className={`flex items-center space-x-1 text-sm ${
                      center.status === 'Operational' ? 'text-green-600' : 'text-red-600'
                    }`}>
                      {center.status === 'Operational' ? <CheckCircle className="h-4 w-4" /> : <AlertCircle className="h-4 w-4" />}
                      <span>{center.status}</span>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <span className="text-gray-500">Capacity:</span>
                      <span className="ml-2 font-medium text-gray-900">{center.capacity}</span>
                    </div>
                    <div>
                      <span className="text-gray-500">Available:</span>
                      <span className="ml-2 font-medium text-gray-900">{center.available}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Emergency Response Teams */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200">
        <div className="p-6 border-b border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900">Emergency Response Teams</h3>
          <p className="text-sm text-gray-500">Current deployment and availability status</p>
        </div>
        <div className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {resourceData.responseTeams.map((team: any, index: number) => (
              <div key={index} className="border border-gray-200 rounded-lg p-4">
                <div className="flex items-center space-x-3 mb-3">
                  <Users className="h-6 w-6 text-blue-500" />
                  <div>
                    <div className="font-medium text-gray-900">{team.name}</div>
                    <div className="text-sm text-gray-500">{team.type}</div>
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-500">Status:</span>
                    <span className={`px-2 py-1 rounded-full text-xs ${
                      team.status === 'Available' ? 'bg-green-100 text-green-800' :
                      team.status === 'Deployed' ? 'bg-blue-100 text-blue-800' :
                      'bg-red-100 text-red-800'
                    }`}>
                      {team.status}
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-500">Location:</span>
                    <span className="font-medium text-gray-900">{team.location}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-500">Members:</span>
                    <span className="font-medium text-gray-900">{team.members}</span>
                  </div>
                </div>
                <button
                  onClick={() => handleContactTeam(team.name)}
                  className="w-full mt-3 px-3 py-2 bg-blue-50 text-blue-600 rounded-lg hover:bg-blue-100 transition-colors duration-200 text-sm font-medium"
                >
                  {teamStatuses[team.name] === 'Available' ? 'Deploy Team' : 
                   teamStatuses[team.name] === 'Deployed' ? 'Recall Team' : 'Activate Team'}
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Route Optimization */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Optimized Routes</h3>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div>
            <h4 className="font-medium text-gray-900 mb-3">Route Efficiency</h4>
            <div className="space-y-3">
              {resourceData.routeEfficiency.map((route: any, index: number) => (
                <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div>
                    <div className="font-medium text-gray-900">{route.route}</div>
                    <div className="text-sm text-gray-500">{route.distance} • {route.time}</div>
                  </div>
                  <div className="text-right">
                    <div className="text-sm font-medium text-green-600">-{route.improvement}</div>
                    <div className="text-xs text-gray-500">optimized</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div>
            <h4 className="font-medium text-gray-900 mb-3">Cost Analysis</h4>
            <div className="space-y-3">
              <div className="flex justify-between p-3 bg-gray-50 rounded-lg">
                <span className="text-gray-600">Total Transport Cost</span>
                <span className="font-semibold text-gray-900">
                  ${routeOptimized ? '37,100' : '45,200'}
                </span>
              </div>
              <div className="flex justify-between p-3 bg-green-50 rounded-lg">
                <span className="text-gray-600">Savings from Optimization</span>
                <span className="font-semibold text-green-600">
                  -${routeOptimized ? '8,100' : '0'}
                </span>
              </div>
              <div className="flex justify-between p-3 bg-blue-50 rounded-lg">
                <span className="text-gray-600">Efficiency Improvement</span>
                <span className="font-semibold text-blue-600">
                  +{routeOptimized ? '23' : '0'}%
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ResourceAllocation;