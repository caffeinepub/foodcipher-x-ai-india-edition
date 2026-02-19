import { useLanguage } from '../contexts/LanguageContext';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Lightbulb } from 'lucide-react';
import { safetyTips } from '../data/safetyTips';

export default function DailyTip() {
  const { t } = useLanguage();
  
  const dayOfYear = Math.floor((Date.now() - new Date(new Date().getFullYear(), 0, 0).getTime()) / 86400000);
  const tipIndex = dayOfYear % safetyTips.length;
  const todaysTip = safetyTips[tipIndex];

  return (
    <Card className="bg-gradient-to-r from-primary/10 to-chart-2/10 border-primary/20">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Lightbulb className="h-5 w-5 text-primary" />
          {t('dailyTip')}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-lg">{todaysTip}</p>
      </CardContent>
    </Card>
  );
}
