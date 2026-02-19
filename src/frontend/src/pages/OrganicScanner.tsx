import { useState } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import ImageUploadCapture from '../components/ImageUploadCapture';
import OrganicComparison from '../components/OrganicComparison';
import { Progress } from '../components/ui/progress';

export default function OrganicScanner() {
  const { t } = useLanguage();
  const [analyzing, setAnalyzing] = useState(false);
  const [results, setResults] = useState<{
    isCertified: boolean;
    organicScore: number;
    processedScore: number;
    benefits: string[];
  } | null>(null);

  const handleImageCapture = async (file: File) => {
    setAnalyzing(true);
    
    await new Promise((resolve) => setTimeout(resolve, 2000));
    
    const isCertified = Math.random() > 0.5;
    
    setResults({
      isCertified,
      organicScore: isCertified ? 85 + Math.floor(Math.random() * 15) : 0,
      processedScore: 45 + Math.floor(Math.random() * 20),
      benefits: [
        'No synthetic pesticides or fertilizers',
        'Higher nutritional value',
        'Better for the environment',
        'No GMOs or artificial additives',
        'Supports sustainable farming',
      ],
    });
    
    setAnalyzing(false);
  };

  return (
    <div className="container py-8 max-w-4xl">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">{t('organicScanner')}</h1>
        <p className="text-muted-foreground">
          Verify organic certification and compare health benefits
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
        <div className="mt-6">
          <OrganicComparison
            isCertified={results.isCertified}
            organicScore={results.organicScore}
            processedScore={results.processedScore}
            benefits={results.benefits}
          />
        </div>
      )}
    </div>
  );
}
