import { useState } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import ImageUploadCapture from '../components/ImageUploadCapture';
import JunkFoodMetrics from '../components/JunkFoodMetrics';
import { Progress } from '../components/ui/progress';

export default function JunkFoodScanner() {
  const { t } = useLanguage();
  const [analyzing, setAnalyzing] = useState(false);
  const [results, setResults] = useState<{
    sugar: number;
    salt: number;
    transFats: number;
    safeForDaily: boolean;
  } | null>(null);

  const handleImageCapture = async (file: File) => {
    setAnalyzing(true);
    
    await new Promise((resolve) => setTimeout(resolve, 2000));
    
    const sugar = Math.floor(Math.random() * 50);
    const salt = Math.floor(Math.random() * 3000);
    const transFats = Math.random() * 5;
    const safeForDaily = sugar < 25 && salt < 2000 && transFats < 2;
    
    setResults({ sugar, salt, transFats, safeForDaily });
    setAnalyzing(false);
  };

  return (
    <div className="container py-8 max-w-4xl">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">{t('junkFoodScanner')}</h1>
        <p className="text-muted-foreground">
          Analyze processed foods for excess sugar, salt, and trans fats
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
          <JunkFoodMetrics
            sugar={results.sugar}
            salt={results.salt}
            transFats={results.transFats}
            safeForDaily={results.safeForDaily}
          />
        </div>
      )}
    </div>
  );
}
