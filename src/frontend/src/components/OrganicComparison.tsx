import { useLanguage } from '../contexts/LanguageContext';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { CheckCircle, XCircle, Leaf } from 'lucide-react';
import { Progress } from './ui/progress';

interface OrganicComparisonProps {
  isCertified: boolean;
  organicScore: number;
  processedScore: number;
  benefits: string[];
}

export default function OrganicComparison({
  isCertified,
  organicScore,
  processedScore,
  benefits,
}: OrganicComparisonProps) {
  const { t } = useLanguage();

  return (
    <div className="space-y-6">
      <Card className={isCertified ? 'border-green-500 border-2' : ''}>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            {isCertified ? (
              <>
                <CheckCircle className="h-6 w-6 text-green-600" />
                {t('organicCertified')}
              </>
            ) : (
              <>
                <XCircle className="h-6 w-6 text-red-600" />
                Not Organic Certified
              </>
            )}
          </CardTitle>
        </CardHeader>
        <CardContent>
          {isCertified ? (
            <p className="text-green-600 dark:text-green-400">
              This product has been verified as organically certified.
            </p>
          ) : (
            <p className="text-muted-foreground">
              No organic certification detected on this product.
            </p>
          )}
        </CardContent>
      </Card>

      {isCertified && (
        <>
          <Card>
            <CardHeader>
              <CardTitle>Health Score Comparison</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div>
                <div className="flex justify-between items-center mb-2">
                  <span className="font-semibold flex items-center gap-2">
                    <Leaf className="h-4 w-4 text-green-600" />
                    Organic Version
                  </span>
                  <span className="text-2xl font-bold text-green-600">{organicScore}</span>
                </div>
                <Progress value={organicScore} className="h-3 [&>div]:bg-green-600" />
              </div>

              <div>
                <div className="flex justify-between items-center mb-2">
                  <span className="font-semibold">Processed Version</span>
                  <span className="text-2xl font-bold">{processedScore}</span>
                </div>
                <Progress value={processedScore} className="h-3" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>{t('organicBenefits')}</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3">
                {benefits.map((benefit, index) => (
                  <li key={index} className="flex items-start gap-2">
                    <CheckCircle className="h-5 w-5 text-green-600 mt-0.5 flex-shrink-0" />
                    <span>{benefit}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </>
      )}
    </div>
  );
}
