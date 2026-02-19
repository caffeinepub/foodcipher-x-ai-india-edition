import { useLanguage } from '../contexts/LanguageContext';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Progress } from './ui/progress';
import { AlertTriangle } from 'lucide-react';
import { useHealthProfile } from '../hooks/useHealthProfile';

interface HealthRiskScoreProps {
  score: number;
  riskLevel: 'safe' | 'moderate' | 'dangerous';
}

export default function HealthRiskScore({ score, riskLevel }: HealthRiskScoreProps) {
  const { t } = useLanguage();
  const { profile } = useHealthProfile();

  const diseaseRisks = {
    safe: ['Minimal health impact with moderate consumption'],
    moderate: ['Possible digestive issues', 'May affect cardiovascular health over time'],
    dangerous: [
      'High risk of food poisoning',
      'Increased cardiovascular disease risk',
      'Potential liver and kidney damage',
    ],
  };

  const consumptionWarnings = {
    safe: 'Safe for daily consumption in recommended quantities',
    moderate: 'Limit to 2-3 times per week',
    dangerous: 'Avoid consumption - seek safer alternatives',
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>{t('healthScore')}</CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <div>
          <div className="flex justify-between items-center mb-2">
            <span className="font-semibold">Overall Safety Score</span>
            <span className="text-3xl font-bold">{score}/100</span>
          </div>
          <Progress value={score} className="h-4" />
        </div>

        <div>
          <h4 className="font-semibold mb-2 flex items-center gap-2">
            <AlertTriangle className="h-4 w-4" />
            {t('diseaseRiskPrediction')}
          </h4>
          <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground">
            {diseaseRisks[riskLevel].map((risk, i) => (
              <li key={i}>{risk}</li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="font-semibold mb-2">{t('dailyConsumptionWarning')}</h4>
          <p className="text-sm">{consumptionWarnings[riskLevel]}</p>
        </div>

        {profile && riskLevel !== 'safe' && (
          <div className="bg-destructive/10 border border-destructive/20 rounded-lg p-4">
            <h4 className="font-semibold mb-2 text-destructive">
              {t('personalizedWarnings')}
            </h4>
            <p className="text-sm">
              Based on your health profile, this product may pose additional risks. Consult with a healthcare professional.
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
