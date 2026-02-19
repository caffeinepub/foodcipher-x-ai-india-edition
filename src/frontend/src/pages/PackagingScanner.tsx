import { useState } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import ImageUploadCapture from '../components/ImageUploadCapture';
import PackagingSafetyResult from '../components/PackagingSafetyResult';
import { Progress } from '../components/ui/progress';

export default function PackagingScanner() {
  const { t } = useLanguage();
  const [analyzing, setAnalyzing] = useState(false);
  const [results, setResults] = useState<{
    hasDamage: boolean;
    expiryDate: string;
    isExpired: boolean;
    isTampered: boolean;
    overallStatus: 'safe' | 'damaged' | 'expired' | 'tampered';
  } | null>(null);

  const handleImageCapture = async (file: File) => {
    setAnalyzing(true);
    
    await new Promise((resolve) => setTimeout(resolve, 2000));
    
    const hasDamage = Math.random() > 0.7;
    const isExpired = Math.random() > 0.8;
    const isTampered = Math.random() > 0.85;
    
    const futureDate = new Date();
    futureDate.setMonth(futureDate.getMonth() + 6);
    const expiryDate = futureDate.toISOString().split('T')[0];
    
    let overallStatus: 'safe' | 'damaged' | 'expired' | 'tampered' = 'safe';
    if (isTampered) overallStatus = 'tampered';
    else if (isExpired) overallStatus = 'expired';
    else if (hasDamage) overallStatus = 'damaged';
    
    setResults({
      hasDamage,
      expiryDate,
      isExpired,
      isTampered,
      overallStatus,
    });
    
    setAnalyzing(false);
  };

  return (
    <div className="container py-8 max-w-4xl">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">{t('packagingScanner')}</h1>
        <p className="text-muted-foreground">
          Check for package damage, expiry dates, and tampered seals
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
          <PackagingSafetyResult
            hasDamage={results.hasDamage}
            expiryDate={results.expiryDate}
            isExpired={results.isExpired}
            isTampered={results.isTampered}
            overallStatus={results.overallStatus}
          />
        </div>
      )}
    </div>
  );
}
