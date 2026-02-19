import { useState } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import ImageUploadCapture from '../components/ImageUploadCapture';
import IngredientList from '../components/IngredientList';
import HealthRiskDisplay from '../components/HealthRiskDisplay';
import { Progress } from '../components/ui/progress';

export default function IngredientScanner() {
  const { t } = useLanguage();
  const [analyzing, setAnalyzing] = useState(false);
  const [results, setResults] = useState<{
    ingredients: Array<{ name: string; eCode?: string; isHarmful: boolean }>;
    shortTermRisks: string[];
    longTermRisks: string[];
  } | null>(null);

  const handleImageCapture = async (file: File) => {
    setAnalyzing(true);
    
    await new Promise((resolve) => setTimeout(resolve, 2000));
    
    // Mock OCR results
    setResults({
      ingredients: [
        { name: 'Sugar', isHarmful: false },
        { name: 'Tartrazine', eCode: 'E102', isHarmful: true },
        { name: 'Salt', isHarmful: false },
        { name: 'Monosodium Glutamate', eCode: 'E621', isHarmful: true },
        { name: 'Citric Acid', eCode: 'E330', isHarmful: false },
      ],
      shortTermRisks: ['May cause allergic reactions', 'Possible headaches', 'Digestive discomfort'],
      longTermRisks: ['Increased risk of obesity', 'Potential neurological effects', 'Cardiovascular strain'],
    });
    
    setAnalyzing(false);
  };

  return (
    <div className="container py-8 max-w-4xl">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">{t('ingredientScanner')}</h1>
        <p className="text-muted-foreground">
          Scan ingredient labels to decode E-codes and identify harmful additives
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
          <IngredientList ingredients={results.ingredients} />
          <HealthRiskDisplay
            shortTermRisks={results.shortTermRisks}
            longTermRisks={results.longTermRisks}
          />
        </div>
      )}
    </div>
  );
}
