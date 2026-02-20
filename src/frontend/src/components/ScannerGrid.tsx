import { useNavigate } from '@tanstack/react-router';
import { useLanguage } from '../contexts/LanguageContext';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';

const scanners = [
  {
    id: 'adulteration',
    path: '/scanner/adulteration',
    icon: '/assets/generated/scanner-adulteration.dim_128x128.png',
    key: 'adulterationScanner',
    description: 'Detect micro-level adulterants',
  },
  {
    id: 'ingredient',
    path: '/scanner/ingredient',
    icon: '/assets/generated/scanner-ingredient.dim_128x128.png',
    key: 'ingredientScanner',
    description: 'Decode E-codes and ingredients',
  },
  {
    id: 'license',
    path: '/scanner/license',
    icon: '/assets/generated/scanner-license.dim_128x128.png',
    key: 'licenseScanner',
    description: 'Verify FSSAI licenses',
  },
  {
    id: 'junkfood',
    path: '/scanner/junkfood',
    icon: '/assets/generated/scanner-junkfood.dim_128x128.png',
    key: 'junkFoodScanner',
    description: 'Analyze processed foods',
  },
  {
    id: 'organic',
    path: '/scanner/organic',
    icon: '/assets/generated/scanner-organic.dim_128x128.png',
    key: 'organicScanner',
    description: 'Verify organic certification',
  },
  {
    id: 'packaging',
    path: '/scanner/packaging',
    icon: '/assets/generated/scanner-packaging.dim_128x128.png',
    key: 'packagingScanner',
    description: 'Check packaging safety',
  },
  {
    id: 'vegetarian',
    path: '/vegetarian-scanner',
    icon: '/assets/generated/vegetarian-scanner-icon.dim_128x128.png',
    key: 'vegetarianScanner',
    description: 'Detect hidden non-veg ingredients',
  },
  {
    id: 'certification',
    path: '/certification-decoder',
    icon: '/assets/generated/certification-decoder-icon.dim_128x128.png',
    key: 'certificationDecoder',
    description: 'Decode certification marks',
  },
  {
    id: 'vegan',
    path: '/vegan-scanner',
    icon: '/assets/generated/vegan-scanner-icon.dim_128x128.png',
    key: 'veganScanner',
    description: 'Verify vegan compliance',
  },
];

export default function ScannerGrid() {
  const { t } = useLanguage();
  const navigate = useNavigate();

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {scanners.map((scanner) => (
        <Card
          key={scanner.id}
          className="cursor-pointer hover:shadow-lg transition-all hover:scale-105 border-2"
          onClick={() => navigate({ to: scanner.path })}
        >
          <CardHeader className="text-center">
            <div className="flex justify-center mb-4">
              <img src={scanner.icon} alt={scanner.id} className="h-24 w-24" />
            </div>
            <CardTitle className="text-xl">{t(scanner.key as any)}</CardTitle>
            <CardDescription>{scanner.description}</CardDescription>
          </CardHeader>
        </Card>
      ))}
    </div>
  );
}
