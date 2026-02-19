import { useNavigate } from '@tanstack/react-router';
import { useLanguage } from '../contexts/LanguageContext';
import { Scan } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import ScannerGrid from '../components/ScannerGrid';
import DailyTip from '../components/DailyTip';

export default function Home() {
  const { t } = useLanguage();
  const navigate = useNavigate();

  return (
    <div className="container py-8">
      <div className="relative mb-12 rounded-2xl overflow-hidden">
        <img
          src="/assets/generated/hero-banner.dim_1200x600.png"
          alt="Hero Banner"
          className="w-full h-[300px] object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-primary/90 to-chart-2/90 flex items-center justify-center">
          <div className="text-center text-white px-4">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">{t('appName')}</h1>
            <p className="text-lg md:text-xl mb-6 opacity-90">
              AI-Powered Food Safety for India
            </p>
            <Button
              size="lg"
              variant="secondary"
              className="gap-2 text-lg px-8 py-6"
              onClick={() => navigate({ to: '/scanner/adulteration' })}
            >
              <Scan className="h-6 w-6" />
              {t('scanNow')}
            </Button>
          </div>
        </div>
      </div>

      <DailyTip />

      <div className="mt-12">
        <h2 className="text-3xl font-bold text-center mb-8">Choose Your Scanner</h2>
        <ScannerGrid />
      </div>
    </div>
  );
}
