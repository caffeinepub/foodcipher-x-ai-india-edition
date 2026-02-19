import { useState } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import HeatMapVisualization from '../components/HeatMapVisualization';
import ProductReportForm from '../components/ProductReportForm';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';

export default function SafetyHeatMap() {
  const { t } = useLanguage();

  return (
    <div className="container py-8 max-w-6xl">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">{t('heatMap')}</h1>
        <p className="text-muted-foreground">
          View regional food safety data and report unsafe products
        </p>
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
