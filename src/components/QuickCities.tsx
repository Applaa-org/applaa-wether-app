import { MapPin } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { popularCities } from '@/data/weather';

interface QuickCitiesProps {
  onCitySelect: (city: string) => void;
}

export default function QuickCities({ onCitySelect }: QuickCitiesProps) {
  return (
    <div className="bg-white/80 backdrop-blur-sm rounded-xl p-6 shadow-lg border border-gray-200/50">
      <div className="flex items-center space-x-2 mb-4">
        <MapPin className="w-5 h-5 text-blue-500" />
        <h3 className="text-lg font-semibold text-gray-800">Popular Cities</h3>
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2">
        {popularCities.map((city) => (
          <Button
            key={city}
            variant="outline"
            size="sm"
            onClick={() => onCitySelect(city)}
            className="justify-start hover:bg-blue-50 hover:border-blue-300 transition-colors"
          >
            {city}
          </Button>
        ))}
      </div>
    </div>
  );
}