// Demo data generation for all components
export const generateDemoData = {
  dashboard: () => ({
    currentRisk: {
      level: 'Medium',
      score: 65,
      confidence: 87
    },
    areasMonitored: 24,
    systemStatus: 98,
    systemUptime: 99.8,
    forecast: [
      { day: 'Today', risk: 65, level: 'medium' },
      { day: 'Tomorrow', risk: 72, level: 'high' },
      { day: 'Wed', risk: 58, level: 'medium' },
      { day: 'Thu', risk: 45, level: 'low' },
      { day: 'Fri', risk: 38, level: 'low' },
      { day: 'Sat', risk: 42, level: 'low' },
      { day: 'Sun', risk: 55, level: 'medium' }
    ],
    currentConditions: [
      { name: 'Rainfall', value: '15.2 mm/h', trend: '↑ Increasing', type: 'rainfall' },
      { name: 'Temperature', value: '24°C', trend: '→ Stable', type: 'temperature' },
      { name: 'Wind Speed', value: '18 km/h', trend: '↓ Decreasing', type: 'wind' },
      { name: 'Humidity', value: '78%', trend: '↑ Rising', type: 'humidity' }
    ],
    alerts: [
      {
        id: '1',
        title: 'Heavy Rainfall Warning',
        description: 'Intense rainfall expected in northern districts for next 6 hours',
        severity: 'High',
        location: 'Northern Districts',
        timestamp: '2 hours ago',
        type: 'weather'
      },
      {
        id: '2',
        title: 'River Level Rising',
        description: 'Yamuna river level approaching warning threshold',
        severity: 'Medium',
        location: 'Central Valley',
        timestamp: '45 minutes ago',
        type: 'water'
      },
      {
        id: '3',
        title: 'Evacuation Complete',
        description: 'All residents evacuated from high-risk zone 7A',
        severity: 'Low',
        location: 'Zone 7A',
        timestamp: '30 minutes ago',
        type: 'evacuation'
      }
    ]
  }),

  mapView: () => ({
    floodZones: [
      { x: 25, y: 30, size: 80, risk: 'high', population: '15,000', lastUpdate: '5 min ago' },
      { x: 60, y: 50, size: 60, risk: 'medium', population: '8,500', lastUpdate: '10 min ago' },
      { x: 15, y: 70, size: 40, risk: 'low', population: '3,200', lastUpdate: '15 min ago' },
      { x: 75, y: 25, size: 70, risk: 'high', population: '12,000', lastUpdate: '3 min ago' },
      { x: 45, y: 80, size: 50, risk: 'medium', population: '6,800', lastUpdate: '8 min ago' }
    ],
    resources: [
      { x: 30, y: 40, name: 'Emergency Center Alpha', type: 'Emergency Response', status: 'Active' },
      { x: 65, y: 35, name: 'Supply Hub Beta', type: 'Supply Center', status: 'Operational' },
      { x: 20, y: 60, name: 'Medical Station Gamma', type: 'Medical', status: 'Ready' },
      { x: 80, y: 70, name: 'Evacuation Point Delta', type: 'Evacuation', status: 'Standby' }
    ],
    waterLevels: [
      { x: 35, y: 25, level: 75, status: 'Warning' },
      { x: 55, y: 45, level: 60, status: 'Normal' },
      { x: 70, y: 55, level: 85, status: 'Critical' },
      { x: 25, y: 75, level: 45, status: 'Low' }
    ]
  }),

  insights: () => ({
    keyStats: [
      { title: 'Average Temperature', value: '26.5°C', change: '+2.3°C', icon: 'thermometer' },
      { title: 'Rainfall This Month', value: '245 mm', change: '+15%', icon: 'cloud' },
      { title: 'Flood Events', value: '8', change: '+3', icon: 'trending-up' },
      { title: 'Risk Assessment', value: '72%', change: '-5%', icon: 'bar-chart' }
    ],
    temperatureData: [
      { label: 'Jan', value: 22 },
      { label: 'Feb', value: 24 },
      { label: 'Mar', value: 26 },
      { label: 'Apr', value: 28 },
      { label: 'May', value: 30 },
      { label: 'Jun', value: 28 },
      { label: 'Jul', value: 26 }
    ],
    rainfallData: [
      { label: 'Week 1', value: 45 },
      { label: 'Week 2', value: 62 },
      { label: 'Week 3', value: 38 },
      { label: 'Week 4', value: 71 }
    ],
    disasterEvents: [
      { type: 'Flash Flood', location: 'Downtown Area', severity: 'High', date: '2 days ago' },
      { type: 'River Overflow', location: 'Riverside District', severity: 'Medium', date: '5 days ago' },
      { type: 'Storm Surge', location: 'Coastal Region', severity: 'Low', date: '1 week ago' },
      { type: 'Urban Flooding', location: 'Industrial Zone', severity: 'High', date: '10 days ago' }
    ],
    geographicData: [
      { region: 'Northern Hills', riskLevel: 'Low', population: '25,000' },
      { region: 'Central Valley', riskLevel: 'High', population: '45,000' },
      { region: 'Eastern Plains', riskLevel: 'Medium', population: '32,000' },
      { region: 'Coastal Areas', riskLevel: 'Critical', population: '18,000' }
    ],
    aiSummary: {
      temperatureTrend: 'increasing',
      tempChange: 2.3,
      rainfallTrend: 'higher than normal',
      rainfallChange: 15,
      riskTrend: 'increased',
      riskChange: 12,
      eventTrend: 'elevated',
      eventCount: 8
    }
  }),

  resources: () => ({
    overview: [
      { title: 'Active Teams', value: '12', change: '+2', icon: 'users', color: 'text-blue-500' },
      { title: 'Vehicles Deployed', value: '28', change: '+5', icon: 'truck', color: 'text-green-500' },
      { title: 'Supply Centers', value: '8', change: '0', icon: 'package', color: 'text-purple-500' },
      { title: 'Coverage Areas', value: '24', change: '+3', icon: 'map-pin', color: 'text-orange-500' }
    ],
    distributionPlan: [
      { location: 'Central District', resources: '500 food packages, 300 blankets', priority: 'High', eta: '2 hours', status: 'In Progress' },
      { location: 'Riverside Area', resources: '200 water bottles, 150 medical kits', priority: 'Medium', eta: '3 hours', status: 'Pending' },
      { location: 'Industrial Zone', resources: '100 generators, 50 fuel containers', priority: 'High', eta: '1.5 hours', status: 'Completed' },
      { location: 'Suburban North', resources: '400 blankets, 200 food packages', priority: 'Low', eta: '4 hours', status: 'Scheduled' }
    ],
    supplyCenters: [
      { name: 'Main Warehouse', capacity: '10,000 items', available: '7,500 items', status: 'Operational' },
      { name: 'Emergency Cache Alpha', capacity: '5,000 items', available: '3,200 items', status: 'Operational' },
      { name: 'Mobile Unit Beta', capacity: '2,000 items', available: '1,800 items', status: 'En Route' },
      { name: 'Community Center', capacity: '3,000 items', available: '500 items', status: 'Low Stock' }
    ],
    responseTeams: [
      { name: 'Alpha Team', type: 'Search & Rescue', status: 'Deployed', location: 'Sector 7', members: 8 },
      { name: 'Bravo Team', type: 'Medical Response', status: 'Available', location: 'Base Camp', members: 6 },
      { name: 'Charlie Team', type: 'Evacuation', status: 'Deployed', location: 'Riverside', members: 10 },
      { name: 'Delta Team', type: 'Supply Distribution', status: 'Available', location: 'Warehouse', members: 5 },
      { name: 'Echo Team', type: 'Communication', status: 'Deployed', location: 'Command Center', members: 4 },
      { name: 'Foxtrot Team', type: 'Engineering', status: 'Maintenance', location: 'Depot', members: 7 }
    ],
    routeEfficiency: [
      { route: 'Central to Riverside', distance: '12.5 km', time: '18 min', improvement: '15%' },
      { route: 'Warehouse to Zone 7', distance: '8.2 km', time: '12 min', improvement: '22%' },
      { route: 'Base to Industrial', distance: '15.1 km', time: '24 min', improvement: '8%' },
      { route: 'Suburban Circuit', distance: '22.8 km', time: '35 min', improvement: '12%' }
    ]
  }),

  monitoring: () => ({
    systemStatus: [
      { name: 'Satellite Feed', type: 'satellite', status: 'online', uptime: '99.2%', description: 'Primary imaging satellite' },
      { name: 'Weather Stations', type: 'network', status: 'online', uptime: '98.8%', description: '24 active stations' },
      { name: 'AI Processing', type: 'system', status: 'warning', uptime: '97.5%', description: 'Minor performance degradation' }
    ],
    weatherData: [
      { location: 'Station Alpha', parameter: 'Rainfall', value: '12.5 mm/h', timestamp: 'Just now' },
      { location: 'Station Beta', parameter: 'Temperature', value: '26.8°C', timestamp: '2 min ago' },
      { location: 'Station Gamma', parameter: 'Wind Speed', value: '15 km/h', timestamp: '1 min ago' },
      { location: 'Station Delta', parameter: 'Pressure', value: '1013 hPa', timestamp: '3 min ago' }
    ],
    satelliteUpdates: [
      { satellite: 'MODIS Terra', region: 'Northern Region', resolution: '250m', status: 'Available', timestamp: '15 min ago' },
      { satellite: 'Landsat 8', region: 'Central Valley', resolution: '30m', status: 'Processing', timestamp: '45 min ago' },
      { satellite: 'Sentinel-2', region: 'Coastal Areas', resolution: '10m', status: 'Available', timestamp: '1 hour ago' }
    ],
    activeAlerts: [
      { title: 'Satellite Connection Lost', description: 'Lost connection to backup satellite feed', severity: 'Medium', location: 'System', timestamp: '5 min ago' },
      { title: 'High Water Level Detected', description: 'Water level sensor showing critical readings', severity: 'High', location: 'River Station 3', timestamp: '10 min ago' },
      { title: 'Weather Station Offline', description: 'Station Echo not responding to queries', severity: 'Low', location: 'Eastern District', timestamp: '25 min ago' }
    ],
    dataSources: [
      { name: 'Weather API', health: 'Excellent', latency: 45 },
      { name: 'Satellite Feed', health: 'Good', latency: 120 },
      { name: 'River Sensors', health: 'Good', latency: 80 },
      { name: 'Ground Stations', health: 'Excellent', latency: 25 }
    ]
  }),

  reports: () => [
    { type: 'Flood Damage Assessment', location: 'Downtown Bridge', severity: 'High', status: 'Reviewed', reporter: 'John Smith', timestamp: '2 hours ago', description: 'Significant structural damage observed on the east side of the bridge. Water levels reached 2.5m above normal.' },
    { type: 'Evacuation Update', location: 'Riverside Apartments', severity: 'Medium', status: 'Pending', reporter: 'Maria Garcia', timestamp: '4 hours ago', description: 'Successfully evacuated 150 residents. Minor injuries reported, all receiving medical attention.' },
    { type: 'Infrastructure Report', location: 'Main Water Pump', severity: 'Critical', status: 'In Progress', reporter: 'David Chen', timestamp: '6 hours ago', description: 'Primary water pump experiencing mechanical failure. Backup systems activated. Repair crew dispatched.' },
    { type: 'Resource Request', location: 'Emergency Shelter B', severity: 'Medium', status: 'Completed', reporter: 'Sarah Johnson', timestamp: '8 hours ago', description: 'Urgent need for additional blankets and food supplies. Currently housing 200+ evacuees.' },
    { type: 'Road Closure', location: 'Highway 45 Mile 12', severity: 'High', status: 'Active', reporter: 'Mike Wilson', timestamp: '12 hours ago', description: 'Highway completely flooded and impassable. Estimated 6-8 hours for water to recede.' }
  ],

  admin: () => ({
    systemMetrics: [
      { name: 'CPU Usage', value: '45%', percentage: 45, status: 'Good' },
      { name: 'Memory', value: '68%', percentage: 68, status: 'Good' },
      { name: 'Storage', value: '23%', percentage: 23, status: 'Good' },
      { name: 'Network', value: '12%', percentage: 12, status: 'Good' },
      { name: 'Database', value: '89%', percentage: 89, status: 'Warning' },
      { name: 'API Response', value: '156ms', percentage: 78, status: 'Good' }
    ],
    dataSources: [
      { name: 'National Weather Service', type: 'Weather API', status: 'Connected', priority: 'High', lastUpdate: '2 min ago', uptime: '99.8%', latency: 45 },
      { name: 'USGS Water Data', type: 'Water Sensors', status: 'Connected', priority: 'High', lastUpdate: '1 min ago', uptime: '98.5%', latency: 120 },
      { name: 'NOAA Satellites', type: 'Satellite Imagery', status: 'Warning', priority: 'Medium', lastUpdate: '15 min ago', uptime: '97.2%', latency: 200 },
      { name: 'Local Sensor Network', type: 'Ground Sensors', status: 'Connected', priority: 'Medium', lastUpdate: '30 sec ago', uptime: '99.1%', latency: 25 },
      { name: 'Emergency Services', type: 'Communication', status: 'Connected', priority: 'High', lastUpdate: '5 min ago', uptime: '99.9%', latency: 80 }
    ],
    users: [
      { name: 'John Administrator', email: 'john@floodai.gov', role: 'Admin', status: 'Active', lastLogin: '2 hours ago' },
      { name: 'Sarah Manager', email: 'sarah@floodai.gov', role: 'Manager', status: 'Active', lastLogin: '30 min ago' },
      { name: 'Mike Responder', email: 'mike@floodai.gov', role: 'Responder', status: 'Active', lastLogin: '10 min ago' },
      { name: 'Lisa Analyst', email: 'lisa@floodai.gov', role: 'Analyst', status: 'Inactive', lastLogin: '2 days ago' }
    ],
    notificationSettings: [
      { type: 'Critical Alerts', description: 'Life-threatening situations', frequency: 'Immediate' },
      { type: 'System Status', description: 'Service outages and maintenance', frequency: 'Every 30 min' },
      { type: 'Data Updates', description: 'New satellite imagery available', frequency: 'Hourly' },
      { type: 'Reports', description: 'Daily summary reports', frequency: 'Daily' }
    ]
  })
};