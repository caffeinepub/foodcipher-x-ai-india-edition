import { useState } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { useActor } from '../hooks/useActor';
import { Loader2 } from 'lucide-react';

export default function ProductReportForm() {
  const { t } = useLanguage();
  const { actor } = useActor();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  
  const [formData, setFormData] = useState({
    productName: '',
    region: '',
    concern: '',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!actor) return;
    
    setIsSubmitting(true);
    
    try {
      // In a real implementation, this would parse and count products
      await actor.recordRegionalSafetyData(formData.region, BigInt(1));
      setSubmitted(true);
      setFormData({ productName: '', region: '', concern: '' });
      
      setTimeout(() => setSubmitted(false), 3000);
    } catch (error) {
      console.error('Failed to submit report:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>{t('reportProduct')}</CardTitle>
      </CardHeader>
      <CardContent>
        {submitted ? (
          <div className="text-center py-8">
            <p className="text-lg font-semibold text-green-600">
              Thank you for your report! It helps keep our community safe.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="productName">Product Name</Label>
              <Input
                id="productName"
                value={formData.productName}
                onChange={(e) => setFormData({ ...formData, productName: e.target.value })}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="region">{t('region')}</Label>
              <Input
                id="region"
                value={formData.region}
                onChange={(e) => setFormData({ ...formData, region: e.target.value })}
                placeholder="e.g., Delhi, Mumbai, Bangalore"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="concern">Safety Concern</Label>
              <Textarea
                id="concern"
                value={formData.concern}
                onChange={(e) => setFormData({ ...formData, concern: e.target.value })}
                placeholder="Describe the safety issue you observed..."
                rows={4}
                required
              />
            </div>

            <Button type="submit" className="w-full" disabled={isSubmitting}>
              {isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              {t('submit')}
            </Button>
          </form>
        )}
      </CardContent>
    </Card>
  );
}
