import { useState } from 'react';
import { useNavigate } from '@tanstack/react-router';
import { useLanguage } from '../contexts/LanguageContext';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import HeatMapVisualization from '../components/HeatMapVisualization';
import ProductReportForm from '../components/ProductReportForm';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { FileText } from 'lucide-react';

export default function SafetyHeatMap() {
  const { t } = useLanguage();
  const navigate = useNavigate();

  return (
    <div className="container py-8 max-w-6xl">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">{t('heatMap')}</h1>
        <p className="text-muted-foreground">
          View regional food safety data and report unsafe products
        </p>
      </div>

      <div className="mb-6">
        <Button
          onClick={() => navigate({ to: '/text-report' })}
          variant="outline"
          className="gap-2"
        >
          <FileText className="h-4 w-4" />
          {t('textReport.reportWithoutCamera')}
        </Button>
      </div>

      <Tabs defaultValue="map" className="w-full">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="map">Safety Map</TabsTrigger>
          <TabsTrigger value="report">{t('reportProduct')}</TabsTrigger>
        </TabsList>

        <TabsContent value="map" className="mt-6">
          <HeatMapVisualization />
        </TabsContent>

        <TabsContent value="report" className="mt-6">
          <ProductReportForm />
        </TabsContent>
      </Tabs>
    </div>
  );
}
