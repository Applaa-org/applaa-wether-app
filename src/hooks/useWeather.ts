import { useState, useEffect } from 'react';
import { ForecastData, mockWeatherData } from '@/data/weather';
import { showError } from '@/utils/toast';

export function useWeather(location: string) {
  const [weatherData, setWeatherData] = useState<ForecastData | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!location) return;

    const fetchWeather = async () => {
      setLoading(true);
      setError(null);
      
      try {
        // Simulate API call delay
        await new Promise(resolve => setTimeout(resolve, 800));
        
        const data = mockWeatherData[location];
        if (data) {
          setWeatherData(data);
        } else {
          // For demo purposes, return New York data for unknown cities
          setWeatherData(mockWeatherData["New York"]);
          showError(`Weather data for ${location} not found. Showing default data.`);
        }
      } catch (err) {
        setError('Failed to fetch weather data');
        showError('Failed to fetch weather data');
      } finally {
        setLoading(false);
      }
    };

    fetchWeather();
  }, [location]);

  return { weatherData, loading, error };
}