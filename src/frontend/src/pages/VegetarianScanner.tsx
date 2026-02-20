import { useState } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { useActor } from '../hooks/useActor';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Alert, AlertDescription } from '../components/ui/alert';
import ImageUploadCapture from '../components/ImageUploadCapture';
import { CheckCircle, XCircle, AlertTriangle, Leaf } from 'lucide-react';

export default function VegetarianScanner() {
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

      // Mock analysis - detect vegetarian certification and hidden ingredients
      const mockIsVegetarian = Math.random() > 0.4;
      const mockCertificationDetected = Math.random() > 0.5;
      const mockHiddenIngredients = mockIsVegetarian
        ? []
        : ['Gelatin (from animal bones)', 'Carmine (from insects)', 'Rennet (from calf stomach)'].slice(
            0,
            Math.floor(Math.random() * 3) + 1
          );

      const scanResult = await actor.performVegetarianScan(
        mockIsVegetarian,
        mockCertificationDetected,
        mockHiddenIngredients,
        0.85 + Math.random() * 0.14
      );

      setResult(scanResult);
    } catch (err: any) {
      console.error('Vegetarian scan error:', err);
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
            src="/assets/generated/vegetarian-scanner-icon.dim_128x128.png"
            alt="Vegetarian Scanner"
            className="h-24 w-24"
          />
        </div>
        <h1 className="text-3xl font-bold mb-2">{t('vegetarianScanner.title')}</h1>
        <p className="text-muted-foreground">{t('vegetarianScanner.description')}</p>
      </div>

      <div className="space-y-6">
        <ImageUploadCapture onCapture={handleCapture} />

        {isAnalyzing && (
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-center gap-3 py-8">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
                <p className="text-lg">{t('vegetarianScanner.scanning')}</p>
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
                <Leaf className="h-6 w-6" />
                {t('vegetarianScanner.results')}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex items-center justify-between p-4 bg-muted rounded-lg">
                <div className="flex items-center gap-3">
                  {result.isVegetarian ? (
                    <CheckCircle className="h-8 w-8 text-green-600" />
                  ) : (
                    <XCircle className="h-8 w-8 text-red-600" />
                  )}
                  <div>
                    <p className="font-semibold text-lg">
                      {result.isVegetarian
                        ? t('vegetarianScanner.isVegetarian')
                        : t('vegetarianScanner.notVegetarian')}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      {t('vegetarianScanner.confidenceScore')}: {(result.confidenceScore * 100).toFixed(1)}%
                    </p>
                  </div>
                </div>
                <Badge variant={result.isVegetarian ? 'default' : 'destructive'} className="text-lg px-4 py-2">
                  {result.isVegetarian ? t('safe') : t('dangerous')}
                </Badge>
              </div>

              {result.certificationDetected && (
                <Alert className="border-green-500 bg-green-50 dark:bg-green-950">
                  <CheckCircle className="h-4 w-4 text-green-600" />
                  <AlertDescription className="text-green-800 dark:text-green-200">
                    {t('vegetarianScanner.certificationDetected')}
                  </AlertDescription>
                </Alert>
              )}

              {result.hiddenIngredients && result.hiddenIngredients.length > 0 && (
                <div className="space-y-3">
                  <h3 className="font-semibold text-lg flex items-center gap-2">
                    <AlertTriangle className="h-5 w-5 text-orange-600" />
                    {t('vegetarianScanner.hiddenIngredients')}
                  </h3>
                  <div className="space-y-2">
                    {result.hiddenIngredients.map((ingredient: string, index: number) => (
                      <div key={index} className="p-3 bg-orange-50 dark:bg-orange-950 rounded-lg border border-orange-200 dark:border-orange-800">
                        <p className="text-sm font-medium text-orange-900 dark:text-orange-100">
                          {ingredient}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {result.isVegetarian && result.hiddenIngredients.length === 0 && (
                <Alert className="border-green-500 bg-green-50 dark:bg-green-950">
                  <CheckCircle className="h-4 w-4 text-green-600" />
                  <AlertDescription className="text-green-800 dark:text-green-200">
                    {t('vegetarianScanner.noHiddenIngredients')}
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
