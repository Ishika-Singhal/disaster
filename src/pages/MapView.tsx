import React, { useState, useEffect } from 'react';
import { Map, Layers, Search, Filter, Satellite, Navigation, Zap, MapPin } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { generateDemoData } from '../utils/demoData';

const MapView: React.FC = () => {
  const navigate = useNavigate();
  const [mapData, setMapData] = useState<any>(null);
  const [activeLayer, setActiveLayer] = useState('risk');
  const [mapView, setMapView] = useState('standard');
  const [selectedZone, setSelectedZone] = useState<any>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [filteredData, setFilteredData] = useState<any>(null);

  useEffect(() => {
    const data = generateDemoData.mapView();
    setMapData(data);
    setFilteredData(data);
  }, []);

  const handleSearch = (query: string) => {
    setSearchQuery(query);
    if (!query.trim()) {
      setFilteredData(mapData);
      return;
    }
    
    const filtered = {
      ...mapData,
      floodZones: mapData.floodZones.filter((zone: any) => 
        zone.risk.toLowerCase().includes(query.toLowerCase())
      ),
      resources: mapData.resources.filter((resource: any) => 
        resource.name.toLowerCase().includes(query.toLowerCase()) ||
        resource.type.toLowerCase().includes(query.toLowerCase())
      )
    };
    setFilteredData(filtered);
  };

  const handleFilterToggle = () => {
    const currentRisk = activeLayer;
    const nextRisk = currentRisk === 'risk' ? 'water' : 
                    currentRisk === 'water' ? 'resources' : 'risk';
    setActiveLayer(nextRisk);
  };

  const layers = [
    { id: 'risk', name: 'Flood Risk', color: 'red' },
    { id: 'historical', name: 'Historical Data', color: 'blue' },
    { id: 'water', name: 'Water Levels', color: 'cyan' },
    { id: 'resources', name: 'Resources', color: 'green' },
  ];

  const mapViews = [
    { id: 'standard', name: 'Standard', icon: Map },
    { id: 'satellite', name: 'Satellite', icon: Satellite },
    { id: 'terrain', name: 'Terrain', icon: Navigation },
  ];

  if (!mapData) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between pl-7 w-full">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Interactive Map</h1>
          <p className="mt-2 text-gray-600">Flood zones, resources, and real-time data visualization</p>
        </div>
        
        <div className="flex items-center space-x-4 mt-4 md:mt-0">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => handleSearch(e.target.value)}
              placeholder="Search location..."
              className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
          <button 
            onClick={handleFilterToggle}
            className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors duration-200"
          >
            <Filter className="h-5 w-5" />
            <span>Filter: {activeLayer}</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Map Controls */}
        <div className="lg:col-span-1 space-y-6">
          {/* Map View Selection */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
            <h3 className="font-semibold text-gray-900 mb-3">Map View</h3>
            <div className="space-y-2">
              {mapViews.map((view) => {
                const Icon = view.icon;
                return (
                  <button
                    key={view.id}
                    onClick={() => setMapView(view.id)}
                    className={`w-full flex items-center space-x-3 px-3 py-2 rounded-lg transition-colors duration-200 ${
                      mapView === view.id
                        ? 'bg-blue-100 text-blue-700 border border-blue-300'
                        : 'hover:bg-gray-50 text-gray-700'
                    }`}
                  >
                    <Icon className="h-5 w-5" />
                    <span>{view.name}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Layer Controls */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
            <h3 className="font-semibold text-gray-900 mb-3">Layers</h3>
            <div className="space-y-2">
              {layers.map((layer) => (
                <label key={layer.id} className="flex items-center space-x-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={activeLayer === layer.id}
                    onChange={() => setActiveLayer(layer.id)}
                    className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                  />
                  <div className={`w-3 h-3 rounded bg-${layer.color}-500`}></div>
                  <span className="text-gray-700">{layer.name}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Legend */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
            <h3 className="font-semibold text-gray-900 mb-3">Risk Levels</h3>
            <div className="space-y-2">
              {['Low', 'Medium', 'High', 'Critical'].map((level, index) => (
                <div key={level} className="flex items-center space-x-3">
                  <div className={`w-4 h-4 rounded ${
                    index === 0 ? 'bg-green-500' :
                    index === 1 ? 'bg-yellow-500' :
                    index === 2 ? 'bg-orange-500' : 'bg-red-500'
                  }`}></div>
                  <span className="text-sm text-gray-700">{level}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Map Container */}
        <div className="lg:col-span-3">
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
            {/* Map Simulation */}
            <div className="relative h-96 md:h-[600px] bg-gradient-to-br from-blue-100 to-green-100">
              <div className="absolute inset-0 p-4">
                <div className="h-full w-full relative">
                  {/* Simulated flood zones */}
                  {filteredData?.floodZones.map((zone: any, index: number) => (
                    <div
                      key={index}
                      className={`absolute rounded-full opacity-60 cursor-pointer hover:opacity-80 transition-opacity duration-200 ${
                        zone.risk === 'high' ? 'bg-red-500' :
                        zone.risk === 'medium' ? 'bg-yellow-500' : 'bg-green-500'
                      }`}
                      style={{
                        left: `${zone.x}%`,
                        top: `${zone.y}%`,
                        width: `${zone.size}px`,
                        height: `${zone.size}px`,
                      }}
                      onClick={() => setSelectedZone(zone)}
                    />
                  ))}

                  {/* Resource points */}
                  {filteredData?.resources.map((resource: any, index: number) => (
                    <div
                      key={index}
                      className="absolute w-8 h-8 bg-blue-600 rounded-full border-2 border-white shadow-lg cursor-pointer hover:scale-110 transition-transform duration-200 flex items-center justify-center"
                      style={{
                        left: `${resource.x}%`,
                        top: `${resource.y}%`,
                      }}
                      onClick={() => navigate('/resources')}
                      title={`${resource.name} - ${resource.type}`}
                    >
                      <MapPin className="h-4 w-4 text-white" />
                    </div>
                  ))}

                  {/* Water level indicators */}
                  {activeLayer === 'water' && mapData?.waterLevels.map((level: any, index: number) => (
                    <div
                      key={index}
                      className="absolute flex items-center justify-center w-8 h-8 bg-cyan-500 rounded-full border-2 border-white shadow-lg cursor-pointer hover:scale-110 transition-transform duration-200"
                      style={{
                        left: `${level.x}%`,
                        top: `${level.y}%`,
                      }}
                      onClick={() => navigate('/monitoring')}
                      title={`Water Level: ${level.level}% - ${level.status}`}
                    >
                      <Zap className="h-4 w-4 text-white" />
                    </div>
                  ))}
                </div>
              </div>

              {/* Map overlay info */}
              <div className="absolute top-4 left-4 bg-white rounded-lg shadow-lg p-3">
                <div className="text-sm font-medium text-gray-900">Layer: {activeLayer}</div>
                <div className="text-xs text-gray-500">View: {mapView}</div>
                <div className="text-xs text-gray-500">
                  Zones: {filteredData?.floodZones.length || 0} | Resources: {filteredData?.resources.length || 0}
                </div>
              </div>

              {/* Zone info panel */}
              {selectedZone && (
                <div className="absolute bottom-4 right-4 bg-white rounded-lg shadow-lg p-4 max-w-sm">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-semibold text-gray-900">Zone Information</h4>
                    <button
                      onClick={() => setSelectedZone(null)}
                      className="text-gray-400 hover:text-gray-600"
                    >
                      ×
                    </button>
                  </div>
                  <div className="space-y-2 text-sm">
                    <div><strong>Risk Level:</strong> {selectedZone.risk}</div>
                    <div><strong>Population:</strong> {selectedZone.population}</div>
                    <div><strong>Last Update:</strong> {selectedZone.lastUpdate}</div>
                    <button
                      onClick={() => navigate('/resources')}
                      className="w-full mt-2 px-3 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors duration-200 text-sm"
                    >
                      Deploy Resources
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MapView;