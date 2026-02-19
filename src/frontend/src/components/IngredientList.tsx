import { useLanguage } from '../contexts/LanguageContext';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { AlertCircle } from 'lucide-react';

interface Ingredient {
  name: string;
  eCode?: string;
  isHarmful: boolean;
}

interface IngredientListProps {
  ingredients: Ingredient[];
}

export default function IngredientList({ ingredients }: IngredientListProps) {
  const { t } = useLanguage();

  const mostHarmful = ingredients.find((ing) => ing.isHarmful);

  return (
    <Card>
      <CardHeader>
        <CardTitle>{t('ingredients')}</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {ingredients.map((ingredient, index) => (
            <div
              key={index}
              className={`p-3 rounded-lg border-2 ${
                ingredient === mostHarmful
                  ? 'bg-destructive/10 border-destructive'
                  : 'border-border'
              }`}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  {ingredient === mostHarmful && (
                    <AlertCircle className="h-5 w-5 text-destructive" />
                  )}
                  <span className="font-medium">{ingredient.name}</span>
                  {ingredient.eCode && (
                    <Badge variant="outline">{ingredient.eCode}</Badge>
                  )}
                </div>
                {ingredient.isHarmful && (
                  <Badge variant="destructive">Harmful</Badge>
                )}
              </div>
              {ingredient === mostHarmful && (
                <p className="text-sm text-destructive mt-2">
                  {t('harmfulIngredient')} - Avoid regular consumption
                </p>
              )}
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
