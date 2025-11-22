import { useState } from 'react';
import Header from '@/components/Header';
import CurrentWeather from '@/components/CurrentWeather';
import ForecastList from '@/components/ForecastList';
import QuickCities from '@/components/QuickCities';
import LoadingSpinner from '@/components/LoadingSpinner';
import { useWeather } from '@/hooks/useWeather';
import { MadeWithApplaa } from '@/components/made-with-applaa';
import { showSuccess } from '@/utils/toast';

export default function WeatherDashboard() {
  const [location, setLocation] = useState('New York');
  const { weatherData, loading, error } = useWeather(location);

  const handleSearch = (query: string) => {
    setLocation(query);
    showSuccess(`Loading weather for ${query}`);
  };

  const handleCitySelect = (city: string) => {
    setLocation(city);
    showSuccess(`Loading weather for ${city}`);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-100 via-indigo-50 to-purple-100">
      <Header onSearch={handleSearch} isSearching={loading} />
      
      <main className="container mx-auto px-4 py-8 space-y-8">
        {loading ? (
          <LoadingSpinner />
        ) : error ? (
          <div className="text-center py-12">
            <p className="text-red-600 text-lg">Error loading weather data</p>
          </div>
        ) : weatherData ? (
          <>
            <CurrentWeather weather={weatherData.current} />
            <ForecastList forecast={weatherData.forecast} />
            <QuickCities onCitySelect={handleCitySelect} />
          </>
        ) : (
          <div className="text-center py-12">
            <p className="text-gray-600 text-lg">Search for a city to see weather data</p>
          </div>
        )}
      </main>

      <footer className="mt-16">
        <MadeWithApplaa />
      </footer>
    </div>
  );
}