import { useState, useEffect } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Checkbox } from '../components/ui/checkbox';
import { useHealthProfile } from '../hooks/useHealthProfile';
import { Loader2 } from 'lucide-react';

export default function HealthProfile() {
  const { t } = useLanguage();
  const { profile, saveProfile, isLoading } = useHealthProfile();
  
  const [age, setAge] = useState('');
  const [weight, setWeight] = useState('');
  const [conditions, setConditions] = useState({
    diabetes: false,
    bloodPressure: false,
    heartDisease: false,
    allergies: false,
  });

  useEffect(() => {
    if (profile) {
      setAge(profile.age.toString());
      setWeight(profile.weight.toString());
      const savedConditions = localStorage.getItem('health-conditions');
      if (savedConditions) {
        setConditions(JSON.parse(savedConditions));
      }
    }
  }, [profile]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    localStorage.setItem('health-conditions', JSON.stringify(conditions));
    await saveProfile(Number(age), Number(weight));
  };

  return (
    <div className="container py-8 max-w-2xl">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">{t('healthProfile')}</h1>
        <p className="text-muted-foreground">
          Set up your health profile for personalized food safety recommendations
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Personal Information</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="age">{t('age')}</Label>
                <Input
                  id="age"
                  type="number"
                  value={age}
                  onChange={(e) => setAge(e.target.value)}
                  required
                  min="1"
                  max="120"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="weight">{t('weight')}</Label>
                <Input
                  id="weight"
                  type="number"
                  value={weight}
                  onChange={(e) => setWeight(e.target.value)}
                  required
                  min="1"
                  max="500"
                />
              </div>
            </div>

            <div className="space-y-4">
              <Label>{t('healthConditions')} (Optional)</Label>
              
              <div className="space-y-3">
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="diabetes"
                    checked={conditions.diabetes}
                    onCheckedChange={(checked) =>
                      setConditions({ ...conditions, diabetes: checked as boolean })
                    }
                  />
                  <label htmlFor="diabetes" className="text-sm cursor-pointer">
                    Diabetes
                  </label>
                </div>

                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="bloodPressure"
                    checked={conditions.bloodPressure}
                    onCheckedChange={(checked) =>
                      setConditions({ ...conditions, bloodPressure: checked as boolean })
                    }
                  />
                  <label htmlFor="bloodPressure" className="text-sm cursor-pointer">
                    High Blood Pressure
                  </label>
                </div>

                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="heartDisease"
                    checked={conditions.heartDisease}
                    onCheckedChange={(checked) =>
                      setConditions({ ...conditions, heartDisease: checked as boolean })
                    }
                  />
                  <label htmlFor="heartDisease" className="text-sm cursor-pointer">
                    Heart Disease
                  </label>
                </div>

                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="allergies"
                    checked={conditions.allergies}
                    onCheckedChange={(checked) =>
                      setConditions({ ...conditions, allergies: checked as boolean })
                    }
                  />
                  <label htmlFor="allergies" className="text-sm cursor-pointer">
                    Food Allergies
                  </label>
                </div>
              </div>
            </div>

            <Button type="submit" className="w-full" disabled={isLoading}>
              {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              {t('saveProfile')}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
