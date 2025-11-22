import { Card, CardContent } from '@/components/ui/card';
import { ForecastDay } from '@/data/weather';

interface ForecastCardProps {
  forecast: ForecastDay;
}

export default function ForecastCard({ forecast }: ForecastCardProps) {
  return (
    <Card className="bg-white/80 backdrop-blur-sm border-gray-200 hover:shadow-lg transition-shadow duration-300">
      <CardContent className="p-4">
        <div className="text-center space-y-3">
          <div className="font-medium text-gray-800">{forecast.day}</div>
          <div className="text-3xl">{forecast.icon}</div>
          <div className="text-sm text-gray-600">{forecast.condition}</div>
          
          <div className="space-y-1">
            <div className="flex justify-between items-center">
              <span className="text-gray-600 text-sm">High</span>
              <span className="font-semibold text-gray-800">{forecast.high}°F</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-600 text-sm">Low</span>
              <span className="font-semibold text-gray-600">{forecast.low}°F</span>
            </div>
          </div>

          <div className="pt-2 border-t border-gray-200 space-y-1">
            <div className="flex justify-between items-center text-xs">
              <span className="text-gray-500">Humidity</span>
              <span className="text-gray-700">{forecast.humidity}%</span>
            </div>
            <div className="flex justify-between items-center text-xs">
              <span className="text-gray-500">Wind</span>
              <span className="text-gray-700">{forecast.windSpeed} mph</span>
            </div>
            <div className="flex justify-between items-center text-xs">
              <span className="text-gray-500">Rain</span>
              <span className="text-gray-700">{forecast.precipitation}%</span>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}