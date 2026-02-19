import { useNavigate } from '@tanstack/react-router';
import { useLanguage } from '../contexts/LanguageContext';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import DailyTip from '../components/DailyTip';
import DidYouKnow from '../components/DidYouKnow';
import { BookOpen, HelpCircle } from 'lucide-react';

export default function Education() {
  const { t } = useLanguage();
  const navigate = useNavigate();

  return (
    <div className="container py-8 max-w-4xl">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">{t('education')}</h1>
        <p className="text-muted-foreground">
          Learn about food safety and test your knowledge
        </p>
      </div>

      <div className="mb-8">
        <img
          src="/assets/generated/education-visual.dim_800x600.png"
          alt="Education"
          className="w-full rounded-2xl shadow-lg"
        />
      </div>

      <div className="space-y-6">
        <DailyTip />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card className="cursor-pointer hover:shadow-lg transition-all" onClick={() => navigate({ to: '/quiz' })}>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BookOpen className="h-6 w-6 text-primary" />
                {t('takeQuiz')}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground mb-4">
                Test your food safety knowledge with our interactive quiz
              </p>
              <Button className="w-full">Start Quiz</Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <HelpCircle className="h-6 w-6 text-primary" />
                {t('didYouKnow')}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <DidYouKnow />
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
