import React from 'react';

interface ChartData {
  label: string;
  value: number;
}

interface ChartProps {
  data: ChartData[];
  type: 'line' | 'bar';
  color: string;
}

const Chart: React.FC<ChartProps> = ({ data, type, color }) => {
  const maxValue = Math.max(...data.map(d => d.value));

  if (type === 'bar') {
    return (
      <div className="space-y-4">
        <div className="flex items-end space-x-2 h-48">
          {data.map((item, index) => (
            <div key={index} className="flex-1 flex flex-col items-center">
              <div 
                className="w-full rounded-t transition-all duration-500"
                style={{ 
                  height: `${(item.value / maxValue) * 100}%`,
                  backgroundColor: color 
                }}
              />
              <div className="text-xs text-gray-600 mt-2 text-center">{item.label}</div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // Line chart simulation
  return (
    <div className="space-y-4">
      <div className="relative h-48">
        <svg className="w-full h-full" viewBox="0 0 400 200">
          <defs>
            <linearGradient id="gradient" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor={color} stopOpacity="0.3" />
              <stop offset="100%" stopColor={color} stopOpacity="0.1" />
            </linearGradient>
          </defs>
          
          {/* Grid lines */}
          {[...Array(5)].map((_, i) => (
            <line 
              key={i}
              x1="0" 
              y1={i * 40} 
              x2="400" 
              y2={i * 40} 
              stroke="#e5e5e5" 
              strokeWidth="1"
            />
          ))}
          
          {/* Line path */}
          <path
            d={data.map((item, index) => {
              const x = (index / (data.length - 1)) * 400;
              const y = 200 - (item.value / maxValue) * 180;
              return `${index === 0 ? 'M' : 'L'} ${x} ${y}`;
            }).join(' ')}
            fill="none"
            stroke={color}
            strokeWidth="3"
            strokeLinecap="round"
          />
          
          {/* Fill area */}
          <path
            d={`${data.map((item, index) => {
              const x = (index / (data.length - 1)) * 400;
              const y = 200 - (item.value / maxValue) * 180;
              return `${index === 0 ? 'M' : 'L'} ${x} ${y}`;
            }).join(' ')} L 400 200 L 0 200 Z`}
            fill="url(#gradient)"
          />
          
          {/* Data points */}
          {data.map((item, index) => {
            const x = (index / (data.length - 1)) * 400;
            const y = 200 - (item.value / maxValue) * 180;
            return (
              <circle
                key={index}
                cx={x}
                cy={y}
                r="4"
                fill={color}
                stroke="white"
                strokeWidth="2"
              />
            );
          })}
        </svg>
      </div>
      
      {/* X-axis labels */}
      <div className="flex justify-between text-xs text-gray-600">
        {data.map((item, index) => (
          <span key={index}>{item.label}</span>
        ))}
      </div>
    </div>
  );
};

export default Chart;