import { useState, useRef } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { Button } from './ui/button';
import { Card, CardContent } from './ui/card';
import { Camera, Upload, X } from 'lucide-react';
import { useCamera } from '../camera/useCamera';
import { Alert, AlertDescription } from './ui/alert';

interface ImageUploadCaptureProps {
  onCapture: (file: File) => void;
}

export default function ImageUploadCapture({ onCapture }: ImageUploadCaptureProps) {
  const { t } = useLanguage();
  const [mode, setMode] = useState<'select' | 'camera' | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const {
    isActive,
    isSupported,
    error,
    isLoading,
    startCamera,
    stopCamera,
    capturePhoto,
    switchCamera,
    videoRef,
    canvasRef,
  } = useCamera({
    facingMode: 'environment',
    quality: 0.9,
  });

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setPreview(e.target?.result as string);
      };
      reader.readAsDataURL(file);
      onCapture(file);
    }
  };

  const handleStartCamera = async () => {
    setMode('camera');
    await startCamera();
  };

  const handleCapture = async () => {
    const photo = await capturePhoto();
    if (photo) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setPreview(e.target?.result as string);
      };
      reader.readAsDataURL(photo);
      onCapture(photo);
      await stopCamera();
      setMode(null);
    }
  };

  const handleReset = () => {
    setPreview(null);
    setMode(null);
    stopCamera();
  };

  const handleSwitchCamera = async () => {
    await switchCamera();
  };

  const isMobile = /Android|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);

  if (preview) {
    return (
      <Card>
        <CardContent className="pt-6">
          <div className="relative">
            <img src={preview} alt="Preview" className="w-full rounded-lg" />
            <Button
              variant="destructive"
              size="icon"
              className="absolute top-2 right-2"
              onClick={handleReset}
            >
              <X className="h-4 w-4" />
            </Button>
          </div>
        </CardContent>
      </Card>
    );
  }

  if (mode === 'camera') {
    return (
      <Card>
        <CardContent className="pt-6">
          {error && (
            <Alert variant="destructive" className="mb-4">
              <AlertDescription>
                {error.type === 'permission' && t('permissionDenied')}
                {error.type === 'not-supported' && t('cameraNotSupported')}
                {error.type !== 'permission' && error.type !== 'not-supported' && error.message}
              </AlertDescription>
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
          </div>

          <div className="flex gap-2 mt-4">
            <Button
              onClick={handleCapture}
              disabled={!isActive || isLoading}
              className="flex-1"
            >
              <Camera className="h-4 w-4 mr-2" />
              {t('capturePhoto')}
            </Button>
            {isMobile && (
              <Button
                onClick={handleSwitchCamera}
                disabled={!isActive || isLoading}
                variant="outline"
              >
                {t('switchCamera')}
              </Button>
            )}
            <Button onClick={handleReset} variant="outline">
              {t('stopScanning')}
            </Button>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardContent className="pt-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Button
            onClick={handleStartCamera}
            disabled={isSupported === false}
            size="lg"
            className="h-32"
          >
            <div className="flex flex-col items-center gap-2">
              <Camera className="h-8 w-8" />
              <span>Use Camera</span>
            </div>
          </Button>

          <Button
            onClick={() => fileInputRef.current?.click()}
            variant="outline"
            size="lg"
            className="h-32"
          >
            <div className="flex flex-col items-center gap-2">
              <Upload className="h-8 w-8" />
              <span>{t('uploadImage')}</span>
            </div>
          </Button>
        </div>

        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          onChange={handleFileSelect}
          className="hidden"
        />
      </CardContent>
    </Card>
  );
}
