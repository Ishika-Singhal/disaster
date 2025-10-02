import React from 'react';
import { Video as LucideIcon} from 'lucide-react';

interface RiskCardProps {
  title: string;
  level: string;
  score: number;
  confidence: number;
  icon: LucideIcon;
  variant?: 'default' | 'info' | 'success';
}

const RiskCard: React.FC<RiskCardProps> = ({ title, level, score, confidence, icon: Icon, variant = 'default' }) => {
  const getColorClasses = () => {
    if (variant === 'info') return 'text-blue-600 bg-blue-50 border-blue-200';
    if (variant === 'success') return 'text-green-600 bg-green-50 border-green-200';
    
    switch (level.toLowerCase()) {
      case 'high':
      case 'critical':
        return 'text-red-600 bg-red-50 border-red-200';
      case 'medium':
        return 'text-yellow-600 bg-yellow-50 border-yellow-200';
      case 'low':
        return 'text-green-600 bg-green-50 border-green-200';
      default:
        return 'text-blue-600 bg-blue-50 border-blue-200';
    }
  };

  const colorClasses = getColorClasses();

  return (
    <div className={`p-6 rounded-lg border-2 ${colorClasses}`}>
      <div className="flex items-center justify-between mb-4">
        <Icon className="h-8 w-8" />
        <div className="text-right">
          <div className="text-2xl font-bold">{typeof score === 'number' ? `${score}%` : score}</div>
          <div className="text-sm opacity-75">{level}</div>
        </div>
      </div>
      <div>
        <div className="font-semibold text-lg mb-1">{title}</div>
        <div className="text-sm opacity-75">Confidence: {confidence}%</div>
      </div>
    </div>
  );
};

export default RiskCard;