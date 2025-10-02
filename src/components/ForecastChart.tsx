import React from 'react';

interface ForecastData {
  day: string;
  risk: number;
  level: string;
}

interface ForecastChartProps {
  data: ForecastData[];
}

const ForecastChart: React.FC<ForecastChartProps> = ({ data }) => {
  const getRiskColor = (level: string) => {
    switch (level.toLowerCase()) {
      case 'low': return 'bg-green-500';
      case 'medium': return 'bg-yellow-500';
      case 'high': return 'bg-orange-500';
      case 'critical': return 'bg-red-500';
      default: return 'bg-gray-500';
    }
  };

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-7 gap-4">
        {data.map((forecast, index) => (
          <div key={index} className="text-center">
            <div className="text-sm font-medium text-gray-700 mb-2">{forecast.day}</div>
            <div className="relative h-20 bg-gray-200 rounded-lg flex items-end justify-center">
              <div 
                className={`w-full rounded-lg ${getRiskColor(forecast.level)} transition-all duration-500`}
                style={{ height: `${forecast.risk}%` }}
              />
              <div className="absolute inset-0 flex items-center justify-center text-white text-xs font-medium">
                {forecast.risk}%
              </div>
            </div>
            <div className="text-xs text-gray-500 mt-2 capitalize">{forecast.level}</div>
          </div>
        ))}
      </div>
      
      {/* Legend */}
      <div className="flex items-center justify-center space-x-6 mt-6">
        {['Low', 'Medium', 'High', 'Critical'].map((level) => (
          <div key={level} className="flex items-center space-x-2">
            <div className={`w-4 h-4 rounded ${getRiskColor(level)}`} />
            <span className="text-sm text-gray-600">{level}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ForecastChart;