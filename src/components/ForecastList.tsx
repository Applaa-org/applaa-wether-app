import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import ForecastCard from './ForecastCard';
import { ForecastDay } from '@/data/weather';

interface ForecastListProps {
  forecast: ForecastDay[];
}

export default function ForecastList({ forecast }: ForecastListProps) {
  return (
    <Card className="bg-gradient-to-br from-indigo-50 to-purple-50 border-0 shadow-xl">
      <CardHeader>
        <CardTitle className="text-xl font-bold text-gray-800">
          5-Day Forecast
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {forecast.map((day, index) => (
            <ForecastCard key={index} forecast={day} />
          ))}
        </div>
      </CardContent>
    </Card>
  );
}