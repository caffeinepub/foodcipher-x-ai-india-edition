import { useState } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import ImageUploadCapture from '../components/ImageUploadCapture';
import RiskLevelIndicator from '../components/RiskLevelIndicator';
import HealthRiskScore from '../components/HealthRiskScore';
import { Progress } from '../components/ui/progress';

export default function AdulterationScanner() {
  const { t } = useLanguage();
  const [analyzing, setAnalyzing] = useState(false);
  const [results, setResults] = useState<{
    contamination: number;
    riskLevel: 'safe' | 'moderate' | 'dangerous';
    healthScore: number;
  } | null>(null);

  const handleImageCapture = async (file: File) => {
    setAnalyzing(true);
    
    // Simulate AI analysis
    await new Promise((resolve) => setTimeout(resolve, 2000));
    
    // Mock results
    const contamination = Math.floor(Math.random() * 100);
    let riskLevel: 'safe' | 'moderate' | 'dangerous';
    if (contamination < 30) riskLevel = 'safe';
    else if (contamination < 70) riskLevel = 'moderate';
    else riskLevel = 'dangerous';
    
    const healthScore = 100 - contamination;
    
    setResults({ contamination, riskLevel, healthScore });
    setAnalyzing(false);
  };

  return (
    <div className="container py-8 max-w-4xl">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">{t('adulterationScanner')}</h1>
        <p className="text-muted-foreground">
          Detect micro-level adulterants and contamination in food products
        </p>
      </div>

      <ImageUploadCapture onCapture={handleImageCapture} />

      {analyzing && (
        <Card className="mt-6">
          <CardContent className="pt-6">
            <p className="text-center mb-4">{t('analyzing')}</p>
            <Progress value={undefined} className="w-full" />
          </CardContent>
        </Card>
      )}

      {results && !analyzing && (
        <div className="mt-6 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>{t('results')}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div>
                <div className="flex justify-between items-center mb-2">
                  <span className="font-semibold">{t('contaminationLevel')}</span>
                  <span className="text-2xl font-bold">{results.contamination}%</span>
                </div>
                <Progress value={results.contamination} className="h-3" />
              </div>

              <div>
                <span className="font-semibold block mb-2">{t('riskLevel')}</span>
                <RiskLevelIndicator level={results.riskLevel} />
              </div>
            </CardContent>
          </Card>

          <HealthRiskScore score={results.healthScore} riskLevel={results.riskLevel} />
        </div>
      )}
    </div>
  );
}
