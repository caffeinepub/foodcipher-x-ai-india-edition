import { useLanguage } from '../contexts/LanguageContext';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Clock, TrendingUp } from 'lucide-react';

interface HealthRiskDisplayProps {
  shortTermRisks: string[];
  longTermRisks: string[];
}

export default function HealthRiskDisplay({ shortTermRisks, longTermRisks }: HealthRiskDisplayProps) {
  const { t } = useLanguage();

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Clock className="h-5 w-5 text-yellow-500" />
            {t('shortTermRisks')}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="space-y-2">
            {shortTermRisks.map((risk, index) => (
              <li key={index} className="flex items-start gap-2">
                <span className="text-yellow-500 mt-1">•</span>
                <span className="text-sm">{risk}</span>
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <TrendingUp className="h-5 w-5 text-red-500" />
            {t('longTermRisks')}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="space-y-2">
            {longTermRisks.map((risk, index) => (
              <li key={index} className="flex items-start gap-2">
                <span className="text-red-500 mt-1">•</span>
                <span className="text-sm">{risk}</span>
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>
    </div>
  );
}
