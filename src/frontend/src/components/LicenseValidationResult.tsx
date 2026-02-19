import { useLanguage } from '../contexts/LanguageContext';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { CheckCircle, XCircle, AlertTriangle, Copy } from 'lucide-react';

interface LicenseValidationResultProps {
  licenseNumber: string;
  status: 'valid' | 'expired' | 'fake' | 'duplicate';
  expiryDate?: string;
}

export default function LicenseValidationResult({
  licenseNumber,
  status,
  expiryDate,
}: LicenseValidationResultProps) {
  const { t } = useLanguage();

  const statusConfig = {
    valid: {
      icon: CheckCircle,
      color: 'text-green-600 dark:text-green-400',
      bgColor: 'bg-green-50 dark:bg-green-950',
      borderColor: 'border-green-200 dark:border-green-800',
      label: t('valid'),
      message: 'This FSSAI license is valid and verified.',
    },
    expired: {
      icon: AlertTriangle,
      color: 'text-yellow-600 dark:text-yellow-400',
      bgColor: 'bg-yellow-50 dark:bg-yellow-950',
      borderColor: 'border-yellow-200 dark:border-yellow-800',
      label: t('expired'),
      message: 'This FSSAI license has expired. Do not purchase this product.',
    },
    fake: {
      icon: XCircle,
      color: 'text-red-600 dark:text-red-400',
      bgColor: 'bg-red-50 dark:bg-red-950',
      borderColor: 'border-red-200 dark:border-red-800',
      label: 'Fake',
      message: 'This license number is not registered with FSSAI. Report this product immediately.',
    },
    duplicate: {
      icon: Copy,
      color: 'text-red-600 dark:text-red-400',
      bgColor: 'bg-red-50 dark:bg-red-950',
      borderColor: 'border-red-200 dark:border-red-800',
      label: t('duplicate'),
      message: 'This license number is being used fraudulently. Report this product.',
    },
  };

  const config = statusConfig[status];
  const Icon = config.icon;

  return (
    <Card className={`${config.bgColor} border-2 ${config.borderColor}`}>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Icon className={`h-6 w-6 ${config.color}`} />
          {t('licenseNumber')} Verification
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div>
          <p className="text-sm text-muted-foreground mb-1">{t('licenseNumber')}</p>
          <p className="text-xl font-mono font-bold">{licenseNumber}</p>
        </div>

        <div>
          <Badge className={config.color} variant="outline">
            {config.label}
          </Badge>
        </div>

        {expiryDate && (
          <div>
            <p className="text-sm text-muted-foreground mb-1">{t('expiryDate')}</p>
            <p className="font-semibold">{expiryDate}</p>
          </div>
        )}

        <div className={`p-4 rounded-lg ${config.bgColor} border ${config.borderColor}`}>
          <p className={`text-sm ${config.color}`}>{config.message}</p>
        </div>
      </CardContent>
    </Card>
  );
}
