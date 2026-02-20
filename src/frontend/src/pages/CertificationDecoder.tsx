import { useState } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { useActor } from '../hooks/useActor';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Alert, AlertDescription } from '../components/ui/alert';
import ImageUploadCapture from '../components/ImageUploadCapture';
import { Award, AlertTriangle, CheckCircle } from 'lucide-react';
import type { CertificationMark } from '../backend';

export default function CertificationDecoder() {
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

      // Mock detected certification marks
      const allMarks: CertificationMark[] = [
        {
          markName: 'ISI Mark',
          issuingAuthority: 'Bureau of Indian Standards (BIS)',
          meaning: 'Product meets Indian Standards for quality and safety',
          complianceStandards: 'IS 1 to IS 18000 series standards',
        },
        {
          markName: 'FSSAI License',
          issuingAuthority: 'Food Safety and Standards Authority of India',
          meaning: 'Food business operator is licensed and follows food safety standards',
          complianceStandards: 'Food Safety and Standards Act, 2006',
        },
        {
          markName: 'Agmark',
          issuingAuthority: 'Directorate of Marketing & Inspection (DMI)',
          meaning: 'Agricultural produce meets quality standards',
          complianceStandards: 'Agricultural Produce (Grading and Marking) Act, 1937',
        },
        {
          markName: 'Ecomark',
          issuingAuthority: 'Bureau of Indian Standards (BIS)',
          meaning: 'Product is environment-friendly',
          complianceStandards: 'Environmental criteria for product categories',
        },
        {
          markName: 'Organic India',
          issuingAuthority: 'APEDA (Agricultural and Processed Food Products Export Development Authority)',
          meaning: 'Product is certified organic',
          complianceStandards: 'National Programme for Organic Production (NPOP)',
        },
      ];

      // Randomly select 1-3 marks
      const numMarks = Math.floor(Math.random() * 3) + 1;
      const shuffled = allMarks.sort(() => 0.5 - Math.random());
      const detectedMarks = shuffled.slice(0, numMarks);

      const scanResult = await actor.decodeCertificationMarks(detectedMarks);
      setResult(scanResult);
    } catch (err: any) {
      console.error('Certification decode error:', err);
      setError(err.message || 'Failed to decode certifications');
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <div className="container py-8 max-w-4xl">
      <div className="mb-8 text-center">
        <div className="flex justify-center mb-4">
          <img
            src="/assets/generated/certification-decoder-icon.dim_128x128.png"
            alt="Certification Decoder"
            className="h-24 w-24"
          />
        </div>
        <h1 className="text-3xl font-bold mb-2">{t('certificationDecoder.title')}</h1>
        <p className="text-muted-foreground">{t('certificationDecoder.description')}</p>
      </div>

      <div className="space-y-6">
        <ImageUploadCapture onCapture={handleCapture} />

        {isAnalyzing && (
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-center gap-3 py-8">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
                <p className="text-lg">{t('certificationDecoder.scanning')}</p>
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

        {result && result.detectedMarks && (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Award className="h-6 w-6" />
                {t('certificationDecoder.marksDetected')}: {result.detectedMarks.length}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {result.detectedMarks.map((mark: CertificationMark, index: number) => (
                <Card key={index} className="border-2">
                  <CardHeader className="pb-3">
                    <div className="flex items-start justify-between">
                      <div className="flex items-center gap-2">
                        <CheckCircle className="h-5 w-5 text-green-600" />
                        <CardTitle className="text-lg">{mark.markName}</CardTitle>
                      </div>
                      <Badge variant="outline">{t('certificationDecoder.certified')}</Badge>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div>
                      <p className="text-sm font-semibold text-muted-foreground mb-1">
                        {t('certificationDecoder.authority')}
                      </p>
                      <p className="text-sm">{mark.issuingAuthority}</p>
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-muted-foreground mb-1">
                        {t('certificationDecoder.meaning')}
                      </p>
                      <p className="text-sm">{mark.meaning}</p>
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-muted-foreground mb-1">
                        {t('certificationDecoder.standards')}
                      </p>
                      <p className="text-sm">{mark.complianceStandards}</p>
                    </div>
                  </CardContent>
                </Card>
              ))}

              {result.detectedMarks.length === 0 && (
                <Alert>
                  <AlertTriangle className="h-4 w-4" />
                  <AlertDescription>{t('certificationDecoder.noMarksDetected')}</AlertDescription>
                </Alert>
              )}
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
