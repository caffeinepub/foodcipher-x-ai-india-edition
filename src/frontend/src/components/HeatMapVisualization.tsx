import { useLanguage } from '../contexts/LanguageContext';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';

const mockRegions = [
  { name: 'Delhi', count: 45, level: 'high' },
  { name: 'Mumbai', count: 38, level: 'high' },
  { name: 'Bangalore', count: 22, level: 'medium' },
  { name: 'Chennai', count: 18, level: 'medium' },
  { name: 'Kolkata', count: 31, level: 'high' },
  { name: 'Hyderabad', count: 15, level: 'low' },
  { name: 'Pune', count: 12, level: 'low' },
  { name: 'Ahmedabad', count: 27, level: 'medium' },
];

export default function HeatMapVisualization() {
  const { t } = useLanguage();

  const getLevelColor = (level: string) => {
    switch (level) {
      case 'high':
        return 'bg-red-500';
      case 'medium':
        return 'bg-yellow-500';
      case 'low':
        return 'bg-green-500';
      default:
        return 'bg-gray-500';
    }
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Regional Safety Overview</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {mockRegions.map((region) => (
              <Card key={region.name} className="border-2">
                <CardContent className="pt-6">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="font-bold text-lg">{region.name}</h3>
                    <div className={`w-4 h-4 rounded-full ${getLevelColor(region.level)}`} />
                  </div>
                  <p className="text-2xl font-bold text-primary">{region.count}</p>
                  <p className="text-sm text-muted-foreground">Reported Issues</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Most Adulterated Products by Region</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {mockRegions.slice(0, 5).map((region) => (
              <div key={region.name} className="flex items-center justify-between p-4 border rounded-lg">
                <div>
                  <h4 className="font-semibold">{region.name}</h4>
                  <p className="text-sm text-muted-foreground">
                    Common issues: Milk adulteration, fake spices, expired products
                  </p>
                </div>
                <Badge variant={region.level === 'high' ? 'destructive' : 'secondary'}>
                  {region.count} reports
                </Badge>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
