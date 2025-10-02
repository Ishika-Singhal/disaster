import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { BarChart3, TrendingUp, Cloud, Thermometer, MapPin, Calendar } from 'lucide-react';
import Chart from '../components/Chart';
import StatCard from '../components/StatCard';
import { generateDemoData } from '../utils/demoData';

const DataInsights: React.FC = () => {
  const navigate = useNavigate();
  const [insightsData, setInsightsData] = useState<any>(null);
  const [selectedTimeRange, setSelectedTimeRange] = useState('7d');
  const [selectedCategory, setSelectedCategory] = useState('weather');
  const [exportStatus, setExportStatus] = useState<string | null>(null);

  useEffect(() => {
    setInsightsData(generateDemoData.insights());
  }, []);

  const timeRanges = [
    { id: '24h', name: '24 Hours' },
    { id: '7d', name: '7 Days' },
    { id: '30d', name: '30 Days' },
    { id: '1y', name: '1 Year' },
  ];

  const categories = [
    { id: 'weather', name: 'Weather Data', icon: Cloud },
    { id: 'disasters', name: 'Disaster Events', icon: TrendingUp },
    { id: 'geography', name: 'Geography', icon: MapPin },
    { id: 'historical', name: 'Historical', icon: Calendar },
  ];

  const handleExportData = (format: string) => {
    setExportStatus(`Exporting as ${format}...`);
    setTimeout(() => {
      setExportStatus(`Data exported successfully as ${format}`);
      setTimeout(() => setExportStatus(null), 3000);
    }, 1500);
  };

  if (!insightsData) {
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
          <h1 className="text-3xl font-bold text-gray-900">Data Insights</h1>
          <p className="mt-2 text-gray-600">Comprehensive analysis of weather, disaster, and geographical data</p>
        </div>
        
        <div className="flex items-center space-x-4 mt-4 md:mt-0">
          <select 
            value={selectedTimeRange}
            onChange={(e) => setSelectedTimeRange(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            {timeRanges.map((range) => (
              <option key={range.id} value={range.id}>{range.name}</option>
            ))}
          </select>
          <button 
            onClick={() => {
              handleExportData('CSV');
            }}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors duration-200"
          >
            Export Data
          </button>
        </div>
      </div>

      {/* Export Status */}
      {exportStatus && (
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <div className="flex items-center space-x-2">
            <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-blue-600"></div>
            <span className="text-blue-800">{exportStatus}</span>
          </div>
        </div>
      )}

      {/* Category Tabs */}
      <div className="border-b border-gray-200">
        <nav className="-mb-px flex space-x-8">
          {categories.map((category) => {
            const Icon = category.icon;
            return (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`flex items-center space-x-2 py-4 px-1 border-b-2 font-medium text-sm transition-colors duration-200 ${
                  selectedCategory === category.id
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                <Icon className="h-5 w-5" />
                <span>{category.name}</span>
              </button>
            );
          })}
        </nav>
      </div>

      {/* Key Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {insightsData.keyStats.map((stat: any, index: number) => (
          <StatCard
            key={index}
            title={stat.title}
            value={stat.value}
            change={stat.change}
            icon={stat.icon === 'thermometer' ? Thermometer : 
                  stat.icon === 'cloud' ? Cloud : 
                  stat.icon === 'trending-up' ? TrendingUp : BarChart3}
          />
        ))}
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Temperature Trends */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Temperature Trends</h3>
          <Chart 
            data={insightsData.temperatureData} 
            type="line"
            color="#F59E0B"
          />
        </div>

        {/* Rainfall Patterns */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Rainfall Patterns</h3>
          <Chart 
            data={insightsData.rainfallData} 
            type="bar"
            color="#3B82F6"
          />
        </div>

        {/* Disaster Events Breakdown */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Disaster Events</h3>
          <div className="space-y-4">
            {insightsData.disasterEvents.map((event: any, index: number) => (
              <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div>
                  <div className="font-medium text-gray-900">{event.type}</div>
                  <div className="text-sm text-gray-500">{event.location}</div>
                </div>
                <div className="text-right">
                  <div className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${
                    event.severity === 'High' ? 'bg-red-100 text-red-800' :
                    event.severity === 'Medium' ? 'bg-yellow-100 text-yellow-800' :
                    'bg-green-100 text-green-800'
                  }`}>
                    {event.severity}
                  </div>
                  <div className="text-sm text-gray-500 mt-1">{event.date}</div>
                </div>
              </div>
            ))}
            <button
              onClick={() => navigate('/map')}
              className="w-full mt-4 px-4 py-2 bg-blue-50 text-blue-600 rounded-lg hover:bg-blue-100 transition-colors duration-200 text-sm font-medium"
            >
              View on Map
            </button>
          </div>
        </div>

        {/* Geographic Data */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Geographic Analysis</h3>
          <div className="space-y-4">
            {insightsData.geographicData.map((data: any, index: number) => (
              <div key={index} className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="w-4 h-4 bg-blue-500 rounded"></div>
                  <span className="text-gray-700">{data.region}</span>
                </div>
                <div className="text-right">
                  <div className="font-semibold text-gray-900">{data.riskLevel}</div>
                  <div className="text-sm text-gray-500">{data.population} people</div>
                </div>
              </div>
            ))}
            <button
              onClick={() => navigate('/resources')}
              className="w-full mt-4 px-4 py-2 bg-green-50 text-green-600 rounded-lg hover:bg-green-100 transition-colors duration-200 text-sm font-medium"
            >
              Allocate Resources
            </button>
          </div>
        </div>
      </div>

      {/* Detailed Analysis */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">AI Analysis Summary</h3>
        <div className="prose max-w-none text-gray-700">
          <p className="mb-4">
            Based on the current data analysis for the selected time period ({selectedTimeRange}), 
            the AI system has identified several key patterns and trends:
          </p>
          <ul className="list-disc list-inside space-y-2">
            <li>Temperature variations show a {insightsData.aiSummary.temperatureTrend} trend with average increase of {insightsData.aiSummary.tempChange}°C</li>
            <li>Rainfall patterns indicate {insightsData.aiSummary.rainfallTrend} precipitation levels, {insightsData.aiSummary.rainfallChange} compared to historical averages</li>
            <li>High-risk areas have {insightsData.aiSummary.riskTrend} by {insightsData.aiSummary.riskChange}% in the selected timeframe</li>
            <li>Disaster event frequency shows {insightsData.aiSummary.eventTrend} pattern with {insightsData.aiSummary.eventCount} events recorded</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default DataInsights;