import { useLanguage } from '../contexts/LanguageContext';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { AlertTriangle, CheckCircle } from 'lucide-react';
import { Progress } from './ui/progress';

interface JunkFoodMetricsProps {
  sugar: number;
  salt: number;
  transFats: number;
  safeForDaily: boolean;
}

export default function JunkFoodMetrics({ sugar, salt, transFats, safeForDaily }: JunkFoodMetricsProps) {
  const { t } = useLanguage();

  const metrics = [
    {
      label: t('excessSugar'),
      value: sugar,
      unit: 'g',
      max: 50,
      threshold: 25,
      excessive: sugar > 25,
    },
    {
      label: t('excessSalt'),
      value: salt,
      unit: 'mg',
      max: 3000,
      threshold: 2000,
      excessive: salt > 2000,
    },
    {
      label: t('transFats'),
      value: transFats.toFixed(1),
      unit: 'g',
      max: 5,
      threshold: 2,
      excessive: transFats > 2,
    },
  ];

  return (
    <Card>
      <CardHeader>
        <CardTitle>{t('results')}</CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {metrics.map((metric) => (
          <div key={metric.label}>
            <div className="flex justify-between items-center mb-2">
              <span className="font-semibold">{metric.label}</span>
              <div className="flex items-center gap-2">
                <span className="text-xl font-bold">
                  {metric.value} {metric.unit}
                </span>
                {metric.excessive && (
                  <AlertTriangle className="h-5 w-5 text-destructive" />
                )}
              </div>
            </div>
            <Progress
              value={(Number(metric.value) / metric.max) * 100}
              className={`h-3 ${metric.excessive ? '[&>div]:bg-destructive' : ''}`}
            />
            {metric.excessive && (
              <p className="text-sm text-destructive mt-1">
                Exceeds recommended daily limit
              </p>
            )}
          </div>
        ))}

        <div className={`p-6 rounded-lg border-2 ${
          safeForDaily
            ? 'bg-green-50 dark:bg-green-950 border-green-200 dark:border-green-800'
            : 'bg-red-50 dark:bg-red-950 border-red-200 dark:border-red-800'
        }`}>
          <div className="flex items-center gap-3">
            {safeForDaily ? (
              <CheckCircle className="h-8 w-8 text-green-600 dark:text-green-400" />
            ) : (
              <AlertTriangle className="h-8 w-8 text-red-600 dark:text-red-400" />
            )}
            <div>
              <p className="font-bold text-lg">{t('safeForDailyUse')}</p>
              <p className={`text-2xl font-bold ${
                safeForDaily
                  ? 'text-green-600 dark:text-green-400'
                  : 'text-red-600 dark:text-red-400'
              }`}>
                {safeForDaily ? t('yes') : t('no')}
              </p>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
