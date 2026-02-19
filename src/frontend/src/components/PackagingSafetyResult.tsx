import { useLanguage } from '../contexts/LanguageContext';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { CheckCircle, XCircle, AlertTriangle, Package, Calendar, Shield } from 'lucide-react';

interface PackagingSafetyResultProps {
  hasDamage: boolean;
  expiryDate: string;
  isExpired: boolean;
  isTampered: boolean;
  overallStatus: 'safe' | 'damaged' | 'expired' | 'tampered';
}

export default function PackagingSafetyResult({
  hasDamage,
  expiryDate,
  isExpired,
  isTampered,
  overallStatus,
}: PackagingSafetyResultProps) {
  const { t } = useLanguage();

  const statusConfig = {
    safe: {
      icon: CheckCircle,
      color: 'text-green-600 dark:text-green-400',
      bgColor: 'bg-green-50 dark:bg-green-950',
      borderColor: 'border-green-200 dark:border-green-800',
      label: t('safe'),
    },
    damaged: {
      icon: AlertTriangle,
      color: 'text-yellow-600 dark:text-yellow-400',
      bgColor: 'bg-yellow-50 dark:bg-yellow-950',
      borderColor: 'border-yellow-200 dark:border-yellow-800',
      label: 'Damaged',
    },
    expired: {
      icon: XCircle,
      color: 'text-red-600 dark:text-red-400',
      bgColor: 'bg-red-50 dark:bg-red-950',
      borderColor: 'border-red-200 dark:border-red-800',
      label: t('expired'),
    },
    tampered: {
      icon: XCircle,
      color: 'text-red-600 dark:text-red-400',
      bgColor: 'bg-red-50 dark:bg-red-950',
      borderColor: 'border-red-200 dark:border-red-800',
      label: 'Tampered',
    },
  };

  const config = statusConfig[overallStatus];
  const StatusIcon = config.icon;

  return (
    <div className="space-y-6">
      <Card className={`${config.bgColor} border-2 ${config.borderColor}`}>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <StatusIcon className={`h-6 w-6 ${config.color}`} />
            Overall Safety: {config.label}
          </CardTitle>
        </CardHeader>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-3">
              <Package className={`h-8 w-8 ${hasDamage ? 'text-red-600' : 'text-green-600'}`} />
              <div>
                <p className="text-sm text-muted-foreground">{t('packageDamage')}</p>
                <p className="font-bold">{hasDamage ? 'Detected' : 'None'}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-3">
              <Calendar className={`h-8 w-8 ${isExpired ? 'text-red-600' : 'text-green-600'}`} />
              <div>
                <p className="text-sm text-muted-foreground">{t('expiryDate')}</p>
                <p className="font-bold">{expiryDate}</p>
                {isExpired && (
                  <Badge variant="destructive" className="mt-1">
                    Expired
                  </Badge>
                )}
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-3">
              <Shield className={`h-8 w-8 ${isTampered ? 'text-red-600' : 'text-green-600'}`} />
              <div>
                <p className="text-sm text-muted-foreground">{t('tamperedSeal')}</p>
                <p className="font-bold">{isTampered ? 'Yes' : 'No'}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
