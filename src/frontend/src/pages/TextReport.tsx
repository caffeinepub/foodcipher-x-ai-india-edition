import { useState } from 'react';
import { useNavigate } from '@tanstack/react-router';
import { useLanguage } from '../contexts/LanguageContext';
import { useActor } from '../hooks/useActor';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Textarea } from '../components/ui/textarea';
import { Label } from '../components/ui/label';
import { Alert, AlertDescription } from '../components/ui/alert';
import { FileText, CheckCircle, AlertCircle } from 'lucide-react';

export default function TextReport() {
  const { t } = useLanguage();
  const { actor } = useActor();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    productName: '',
    adulterantDescription: '',
    visualAppearance: '',
    problemExplanation: '',
    reporterLocation: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!actor) {
      setSubmitStatus('error');
      setErrorMessage('Backend not available. Please try again.');
      return;
    }

    if (!formData.productName || !formData.adulterantDescription || !formData.problemExplanation) {
      setSubmitStatus('error');
      setErrorMessage('Please fill in all required fields.');
      return;
    }

    setIsSubmitting(true);
    setSubmitStatus('idle');

    try {
      await actor.submitAdulterantReport(
        formData.productName,
        formData.adulterantDescription,
        formData.visualAppearance,
        formData.problemExplanation,
        formData.reporterLocation
      );

      setSubmitStatus('success');
      setFormData({
        productName: '',
        adulterantDescription: '',
        visualAppearance: '',
        problemExplanation: '',
        reporterLocation: '',
      });

      setTimeout(() => {
        navigate({ to: '/heat-map' });
      }, 2000);
    } catch (error: any) {
      console.error('Error submitting report:', error);
      setSubmitStatus('error');
      setErrorMessage(error.message || 'Failed to submit report. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="container py-8 max-w-3xl">
      <div className="mb-8 text-center">
        <div className="flex justify-center mb-4">
          <img
            src="/assets/generated/text-report-icon.dim_128x128.png"
            alt="Text Report"
            className="h-24 w-24"
          />
        </div>
        <h1 className="text-3xl font-bold mb-2">{t('textReport.title')}</h1>
        <p className="text-muted-foreground">
          {t('textReport.description')}
        </p>
      </div>

      {submitStatus === 'success' && (
        <Alert className="mb-6 border-green-500 bg-green-50 dark:bg-green-950">
          <CheckCircle className="h-4 w-4 text-green-600" />
          <AlertDescription className="text-green-800 dark:text-green-200">
            {t('textReport.success')}
          </AlertDescription>
        </Alert>
      )}

      {submitStatus === 'error' && (
        <Alert variant="destructive" className="mb-6">
          <AlertCircle className="h-4 w-4" />
          <AlertDescription>{errorMessage}</AlertDescription>
        </Alert>
      )}

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <FileText className="h-5 w-5" />
            {t('textReport.formTitle')}
          </CardTitle>
          <CardDescription>{t('textReport.formDescription')}</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="productName">
                {t('textReport.productName')} <span className="text-destructive">*</span>
              </Label>
              <Input
                id="productName"
                name="productName"
                value={formData.productName}
                onChange={handleChange}
                placeholder={t('textReport.productNamePlaceholder')}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="adulterantDescription">
                {t('textReport.adulterantDescription')} <span className="text-destructive">*</span>
              </Label>
              <Input
                id="adulterantDescription"
                name="adulterantDescription"
                value={formData.adulterantDescription}
                onChange={handleChange}
                placeholder={t('textReport.adulterantDescriptionPlaceholder')}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="visualAppearance">{t('textReport.visualAppearance')}</Label>
              <Textarea
                id="visualAppearance"
                name="visualAppearance"
                value={formData.visualAppearance}
                onChange={handleChange}
                placeholder={t('textReport.visualAppearancePlaceholder')}
                rows={3}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="problemExplanation">
                {t('textReport.problemExplanation')} <span className="text-destructive">*</span>
              </Label>
              <Textarea
                id="problemExplanation"
                name="problemExplanation"
                value={formData.problemExplanation}
                onChange={handleChange}
                placeholder={t('textReport.problemExplanationPlaceholder')}
                rows={5}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="reporterLocation">{t('textReport.location')}</Label>
              <Input
                id="reporterLocation"
                name="reporterLocation"
                value={formData.reporterLocation}
                onChange={handleChange}
                placeholder={t('textReport.locationPlaceholder')}
              />
            </div>

            <Button type="submit" className="w-full" disabled={isSubmitting}>
              {isSubmitting ? t('loading') : t('textReport.submit')}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
