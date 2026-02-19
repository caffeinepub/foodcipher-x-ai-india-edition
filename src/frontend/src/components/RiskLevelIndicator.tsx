import { useLanguage } from '../contexts/LanguageContext';
import { Badge } from './ui/badge';
import { AlertCircle, AlertTriangle, CheckCircle } from 'lucide-react';

interface RiskLevelIndicatorProps {
  level: 'safe' | 'moderate' | 'dangerous';
}

export default function RiskLevelIndicator({ level }: RiskLevelIndicatorProps) {
  const { t } = useLanguage();

  const config = {
    safe: {
      icon: CheckCircle,
      color: 'bg-green-500',
      textColor: 'text-green-700 dark:text-green-400',
      label: t('safe'),
    },
    moderate: {
      icon: AlertTriangle,
      color: 'bg-yellow-500',
      textColor: 'text-yellow-700 dark:text-yellow-400',
      label: t('moderate'),
    },
    dangerous: {
      icon: AlertCircle,
      color: 'bg-red-500',
      textColor: 'text-red-700 dark:text-red-400',
      label: t('dangerous'),
    },
  };

  const { icon: Icon, color, textColor, label } = config[level];

  return (
    <div className={`flex items-center gap-3 p-4 rounded-lg border-2 ${textColor}`}>
      <div className={`${color} p-2 rounded-full`}>
        <Icon className="h-6 w-6 text-white" />
      </div>
      <span className="text-xl font-bold">{label}</span>
    </div>
  );
}
