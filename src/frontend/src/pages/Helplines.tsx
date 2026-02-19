import { useLanguage } from '../contexts/LanguageContext';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Phone } from 'lucide-react';
import { helplineNumbers } from '../data/helplineNumbers';

export default function Helplines() {
  const { t } = useLanguage();

  const handleCall = (number: string) => {
    window.location.href = `tel:${number}`;
  };

  return (
    <div className="container py-8 max-w-4xl">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">{t('helplines')}</h1>
        <p className="text-muted-foreground">
          Emergency contacts and helpline numbers for food safety and health
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Phone className="h-5 w-5 text-primary" />
              {t('foodSafetyHelpline')}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold mb-4">{helplineNumbers.foodSafety}</p>
            <Button onClick={() => handleCall(helplineNumbers.foodSafety)} className="w-full">
              {t('callNow')}
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Phone className="h-5 w-5 text-primary" />
              {t('consumerHelpline')}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold mb-4">{helplineNumbers.consumer}</p>
            <Button onClick={() => handleCall(helplineNumbers.consumer)} className="w-full">
              {t('callNow')}
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Phone className="h-5 w-5 text-destructive" />
              {t('ambulance')}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold mb-4">{helplineNumbers.ambulance}</p>
            <Button 
              onClick={() => handleCall(helplineNumbers.ambulance)} 
              variant="destructive" 
              className="w-full"
            >
              {t('callNow')}
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Phone className="h-5 w-5 text-destructive" />
              {t('emergency')}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold mb-4">{helplineNumbers.emergency}</p>
            <Button 
              onClick={() => handleCall(helplineNumbers.emergency)} 
              variant="destructive" 
              className="w-full"
            >
              {t('callNow')}
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
