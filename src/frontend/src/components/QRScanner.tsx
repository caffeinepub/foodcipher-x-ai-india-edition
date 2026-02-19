import { useLanguage } from '../contexts/LanguageContext';
import { Card, CardContent } from './ui/card';
import { Button } from './ui/button';
import { Alert, AlertDescription } from './ui/alert';
import { useQRScanner } from '../qr-code/useQRScanner';

interface QRScannerProps {
  onScan: (data: string) => void;
}

export default function QRScanner({ onScan }: QRScannerProps) {
  const { t } = useLanguage();
  const {
    qrResults,
    isScanning,
    isActive,
    error,
    isLoading,
    canStartScanning,
    startScanning,
    stopScanning,
    switchCamera,
    clearResults,
    videoRef,
    canvasRef,
  } = useQRScanner({
    facingMode: 'environment',
    scanInterval: 100,
    maxResults: 5,
  });

  const isMobile = /Android|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);

  // Auto-trigger onScan when QR code is detected
  if (qrResults.length > 0 && isScanning) {
    stopScanning();
    onScan(qrResults[0].data);
  }

  return (
    <Card>
      <CardContent className="pt-6">
        {error && (
          <Alert variant="destructive" className="mb-4">
            <AlertDescription>{error.message}</AlertDescription>
          </Alert>
        )}

        <div className="relative bg-black rounded-lg overflow-hidden" style={{ aspectRatio: '4/3' }}>
          <video
            ref={videoRef}
            autoPlay
            playsInline
            muted
            className="w-full h-full object-cover"
          />
          <canvas ref={canvasRef} className="hidden" />
          
          {isScanning && (
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="border-4 border-primary w-64 h-64 rounded-lg"></div>
            </div>
          )}
        </div>

        <div className="flex gap-2 mt-4">
          {!isActive && (
            <Button
              onClick={startScanning}
              disabled={!canStartScanning || isLoading}
              className="flex-1"
            >
              {t('startScanning')}
            </Button>
          )}
          {isActive && (
            <>
              <Button onClick={stopScanning} disabled={isLoading} className="flex-1">
                {t('stopScanning')}
              </Button>
              {isMobile && (
                <Button onClick={switchCamera} disabled={isLoading} variant="outline">
                  {t('switchCamera')}
                </Button>
              )}
            </>
          )}
        </div>

        {qrResults.length > 0 && (
          <div className="mt-4">
            <div className="flex justify-between items-center mb-2">
              <h4 className="font-semibold">{t('results')}</h4>
              <Button variant="ghost" size="sm" onClick={clearResults}>
                {t('clearResults')}
              </Button>
            </div>
            <div className="space-y-2">
              {qrResults.map((result) => (
                <div key={result.timestamp} className="p-3 bg-muted rounded-lg">
                  <p className="text-sm font-mono break-all">{result.data}</p>
                  <p className="text-xs text-muted-foreground mt-1">
                    {new Date(result.timestamp).toLocaleTimeString()}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
