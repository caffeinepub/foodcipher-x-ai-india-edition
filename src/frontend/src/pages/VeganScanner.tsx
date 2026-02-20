import { useState } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { useActor } from '../hooks/useActor';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Alert, AlertDescription } from '../components/ui/alert';
import ImageUploadCapture from '../components/ImageUploadCapture';
import { CheckCircle, XCircle, AlertTriangle, Sprout, Lightbulb } from 'lucide-react';

export default function VeganScanner() {
  const { t } = useLanguage();
  const { actor } = useActor();
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [result, setResult] = useState<any>(null);
  const [error, setError] = useState<string | null>(null);

  const handleCapture = async (file: File) => {
    if (!actor) {
      setError('Backend not available');
      return;
    }

    setIsAnalyzing(true);
    setError(null);
    setResult(null);

    try {
      // Simulate analysis delay
      await new Promise((resolve) => setTimeout(resolve, 2000));

      // Mock analysis - detect vegan compliance
      const mockIsVegan = Math.random() > 0.5;
      const mockVeganCertificationDetected = mockIsVegan && Math.random() > 0.6;
      
      const animalIngredients: [string, string][] = mockIsVegan
        ? []
        : [
            ['Milk', 'Dairy from cows'] as [string, string],
            ['Whey', 'Dairy byproduct'] as [string, string],
            ['Honey', 'Produced by bees'] as [string, string],
            ['Gelatin', 'Derived from animal collagen'] as [string, string],
            ['Casein', 'Milk protein'] as [string, string],
          ].slice(0, Math.floor(Math.random() * 3) + 1);

      const veganAlternatives = mockIsVegan
        ? []
        : [
            'Use plant-based milk (almond, soy, oat)',
            'Replace with agar-agar or pectin',
            'Try maple syrup or agave nectar',
            'Look for certified vegan alternatives',
          ];

      const scanResult = await actor.performVeganComplianceScan(
        mockIsVegan,
        mockVeganCertificationDetected,
        animalIngredients,
        veganAlternatives
      );

      setResult(scanResult);
    } catch (err: any) {
      console.error('Vegan scan error:', err);
      setError(err.message || 'Failed to analyze product');
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <div className="container py-8 max-w-4xl">
      <div className="mb-8 text-center">
        <div className="flex justify-center mb-4">
          <img
            src="/assets/generated/vegan-scanner-icon.dim_128x128.png"
            alt="Vegan Scanner"
            className="h-24 w-24"
          />
        </div>
        <h1 className="text-3xl font-bold mb-2">{t('veganScanner.title')}</h1>
        <p className="text-muted-foreground">{t('veganScanner.description')}</p>
      </div>

      <div className="space-y-6">
        <ImageUploadCapture onCapture={handleCapture} />

        {isAnalyzing && (
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-center gap-3 py-8">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
                <p className="text-lg">{t('veganScanner.scanning')}</p>
              </div>
            </CardContent>
          </Card>
        )}

        {error && (
          <Alert variant="destructive">
            <AlertTriangle className="h-4 w-4" />
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        )}

        {result && (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Sprout className="h-6 w-6" />
                {t('veganScanner.results')}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex items-center justify-between p-4 bg-muted rounded-lg">
                <div className="flex items-center gap-3">
                  {result.isVegan ? (
                    <CheckCircle className="h-8 w-8 text-green-600" />
                  ) : (
                    <XCircle className="h-8 w-8 text-red-600" />
                  )}
                  <div>
                    <p className="font-semibold text-lg">
                      {result.isVegan ? t('veganScanner.isVegan') : t('veganScanner.notVegan')}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      {result.isVegan
                        ? t('veganScanner.noAnimalProducts')
                        : t('veganScanner.containsAnimalProducts')}
                    </p>
                  </div>
                </div>
                <Badge variant={result.isVegan ? 'default' : 'destructive'} className="text-lg px-4 py-2">
                  {result.isVegan ? t('safe') : t('dangerous')}
                </Badge>
              </div>

              {result.veganCertificationDetected && (
                <Alert className="border-green-500 bg-green-50 dark:bg-green-950">
                  <CheckCircle className="h-4 w-4 text-green-600" />
                  <AlertDescription className="text-green-800 dark:text-green-200">
                    {t('veganScanner.certificationDetected')}
                  </AlertDescription>
                </Alert>
              )}

              {result.animalDerivedIngredients && result.animalDerivedIngredients.length > 0 && (
                <div className="space-y-3">
                  <h3 className="font-semibold text-lg flex items-center gap-2">
                    <AlertTriangle className="h-5 w-5 text-orange-600" />
                    {t('veganScanner.animalIngredients')}
                  </h3>
                  <div className="space-y-2">
                    {result.animalDerivedIngredients.map(([ingredient, source]: [string, string], index: number) => (
                      <div
                        key={index}
                        className="p-3 bg-orange-50 dark:bg-orange-950 rounded-lg border border-orange-200 dark:border-orange-800"
                      >
                        <p className="text-sm font-medium text-orange-900 dark:text-orange-100">
                          {ingredient}
                        </p>
                        <p className="text-xs text-orange-700 dark:text-orange-300 mt-1">
                          {t('veganScanner.source')}: {source}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {result.veganAlternatives && result.veganAlternatives.length > 0 && (
                <div className="space-y-3">
                  <h3 className="font-semibold text-lg flex items-center gap-2">
                    <Lightbulb className="h-5 w-5 text-blue-600" />
                    {t('veganScanner.alternatives')}
                  </h3>
                  <div className="space-y-2">
                    {result.veganAlternatives.map((alternative: string, index: number) => (
                      <div
                        key={index}
                        className="p-3 bg-blue-50 dark:bg-blue-950 rounded-lg border border-blue-200 dark:border-blue-800"
                      >
                        <p className="text-sm text-blue-900 dark:text-blue-100">{alternative}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {result.isVegan && result.animalDerivedIngredients.length === 0 && (
                <Alert className="border-green-500 bg-green-50 dark:bg-green-950">
                  <CheckCircle className="h-4 w-4 text-green-600" />
                  <AlertDescription className="text-green-800 dark:text-green-200">
                    {t('veganScanner.fullyVegan')}
                  </AlertDescription>
                </Alert>
              )}
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
