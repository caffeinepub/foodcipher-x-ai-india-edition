import { useState } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import ImageUploadCapture from '../components/ImageUploadCapture';
import QRScanner from '../components/QRScanner';
import LicenseValidationResult from '../components/LicenseValidationResult';
import { Progress } from '../components/ui/progress';

export default function LicenseScanner() {
  const { t } = useLanguage();
  const [analyzing, setAnalyzing] = useState(false);
  const [results, setResults] = useState<{
    licenseNumber: string;
    status: 'valid' | 'expired' | 'fake' | 'duplicate';
    expiryDate?: string;
  } | null>(null);

  const handleImageCapture = async (file: File) => {
    setAnalyzing(true);
    
    await new Promise((resolve) => setTimeout(resolve, 2000));
    
    // Mock OCR extraction
    const mockLicense = '12345678901234';
    const statuses: Array<'valid' | 'expired' | 'fake' | 'duplicate'> = ['valid', 'expired', 'fake', 'duplicate'];
    const randomStatus = statuses[Math.floor(Math.random() * statuses.length)];
    
    setResults({
      licenseNumber: mockLicense,
      status: randomStatus,
      expiryDate: randomStatus === 'valid' ? '2026-12-31' : undefined,
    });
    
    setAnalyzing(false);
  };

  const handleQRScan = (data: string) => {
    setAnalyzing(true);
    
    setTimeout(() => {
      setResults({
        licenseNumber: data,
        status: 'valid',
        expiryDate: '2026-12-31',
      });
      setAnalyzing(false);
    }, 1000);
  };

  return (
    <div className="container py-8 max-w-4xl">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">{t('licenseScanner')}</h1>
        <p className="text-muted-foreground">
          Verify FSSAI licenses and detect fake or expired certifications
        </p>
      </div>

      <Tabs defaultValue="image" className="w-full">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="image">Image Scan</TabsTrigger>
          <TabsTrigger value="qr">QR Code</TabsTrigger>
        </TabsList>

        <TabsContent value="image" className="mt-6">
          <ImageUploadCapture onCapture={handleImageCapture} />
        </TabsContent>

        <TabsContent value="qr" className="mt-6">
          <QRScanner onScan={handleQRScan} />
        </TabsContent>
      </Tabs>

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
          <LicenseValidationResult
            licenseNumber={results.licenseNumber}
            status={results.status}
            expiryDate={results.expiryDate}
          />
        </div>
      )}
    </div>
  );
}
