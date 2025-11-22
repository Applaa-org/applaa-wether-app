export interface WeatherData {
  location: string;
  country: string;
  temperature: number;
  feelsLike: number;
  condition: string;
  icon: string;
  humidity: number;
  windSpeed: number;
  pressure: number;
  visibility: number;
  uvIndex: number;
  sunrise: string;
  sunset: string;
  lastUpdated: string;
}

export interface ForecastDay {
  date: string;
  day: string;
  high: number;
  low: number;
  condition: string;
  icon: string;
  humidity: number;
  windSpeed: number;
  precipitation: number;
}

export interface ForecastData {
  current: WeatherData;
  forecast: ForecastDay[];
}

export const mockWeatherData: Record<string, ForecastData> = {
  "New York": {
    current: {
      location: "New York",
      country: "United States",
      temperature: 72,
      feelsLike: 75,
      condition: "Partly Cloudy",
      icon: "⛅",
      humidity: 65,
      windSpeed: 8,
      pressure: 1013,
      visibility: 10,
      uvIndex: 6,
      sunrise: "06:15",
      sunset: "19:45",
      lastUpdated: "2024-01-15 14:30"
    },
    forecast: [
      { date: "2024-01-16", day: "Today", high: 75, low: 62, condition: "Partly Cloudy", icon: "⛅", humidity: 65, windSpeed: 8, precipitation: 10 },
      { date: "2024-01-17", day: "Tomorrow", high: 78, low: 64, condition: "Sunny", icon: "☀️", humidity: 58, windSpeed: 6, precipitation: 0 },
      { date: "2024-01-18", day: "Thursday", high: 73, low: 59, condition: "Rainy", icon: "🌧️", humidity: 80, windSpeed: 12, precipitation: 85 },
      { date: "2024-01-19", day: "Friday", high: 69, low: 55, condition: "Cloudy", icon: "☁️", humidity: 72, windSpeed: 10, precipitation: 20 },
      { date: "2024-01-20", day: "Saturday", high: 71, low: 57, condition: "Sunny", icon: "☀️", humidity: 60, windSpeed: 7, precipitation: 5 }
    ]
  },
  "London": {
    current: {
      location: "London",
      country: "United Kingdom",
      temperature: 58,
      feelsLike: 55,
      condition: "Rainy",
      icon: "🌧️",
      humidity: 85,
      windSpeed: 15,
      pressure: 1008,
      visibility: 8,
      uvIndex: 2,
      sunrise: "07:45",
      sunset: "16:30",
      lastUpdated: "2024-01-15 14:30"
    },
    forecast: [
      { date: "2024-01-16", day: "Today", high: 60, low: 48, condition: "Rainy", icon: "🌧️", humidity: 85, windSpeed: 15, precipitation: 75 },
      { date: "2024-01-17", day: "Tomorrow", high: 62, low: 50, condition: "Cloudy", icon: "☁️", humidity: 78, windSpeed: 12, precipitation: 30 },
      { date: "2024-01-18", day: "Thursday", high: 59, low: 46, condition: "Partly Cloudy", icon: "⛅", humidity: 70, windSpeed: 10, precipitation: 15 },
      { date: "2024-01-19", day: "Friday", high: 57, low: 44, condition: "Sunny", icon: "☀️", humidity: 65, windSpeed: 8, precipitation: 5 },
      { date: "2024-01-20", day: "Saturday", high: 61, low: 47, condition: "Partly Cloudy", icon: "⛅", humidity: 68, windSpeed: 9, precipitation: 10 }
    ]
  },
  "Tokyo": {
    current: {
      location: "Tokyo",
      country: "Japan",
      temperature: 68,
      feelsLike: 70,
      condition: "Sunny",
      icon: "☀️",
      humidity: 55,
      windSpeed: 5,
      pressure: 1020,
      visibility: 12,
      uvIndex: 7,
      sunrise: "06:30",
      sunset: "17:15",
      lastUpdated: "2024-01-15 14:30"
    },
    forecast: [
      { date: "2024-01-16", day: "Today", high: 70, low: 58, condition: "Sunny", icon: "☀️", humidity: 55, windSpeed: 5, precipitation: 0 },
      { date: "2024-01-17", day: "Tomorrow", high: 72, low: 60, condition: "Partly Cloudy", icon: "⛅", humidity: 60, windSpeed: 7, precipitation: 5 },
      { date: "2024-01-18", day: "Thursday", high: 69, low: 57, condition: "Cloudy", icon: "☁️", humidity: 68, windSpeed: 9, precipitation: 25 },
      { date: "2024-01-19", day: "Friday", high: 66, low: 54, condition: "Rainy", icon: "🌧️", humidity: 82, windSpeed: 11, precipitation: 70 },
      { date: "2024-01-20", day: "Saturday", high: 68, low: 56, condition: "Partly Cloudy", icon: "⛅", humidity: 62, windSpeed: 8, precipitation: 10 }
    ]
  },
  "Sydney": {
    current: {
      location: "Sydney",
      country: "Australia",
      temperature: 82,
      feelsLike: 85,
      condition: "Sunny",
      icon: "☀️",
      humidity: 45,
      windSpeed: 12,
      pressure: 1018,
      visibility: 15,
      uvIndex: 9,
      sunrise: "05:45",
      sunset: "19:30",
      lastUpdated: "2024-01-15 14:30"
    },
    forecast: [
      { date: "2024-01-16", day: "Today", high: 85, low: 72, condition: "Sunny", icon: "☀️", humidity: 45, windSpeed: 12, precipitation: 0 },
      { date: "2024-01-17", day: "Tomorrow", high: 87, low: 74, condition: "Sunny", icon: "☀️", humidity: 42, windSpeed: 10, precipitation: 0 },
      { date: "2024-01-18", day: "Thursday", high: 83, low: 70, condition: "Partly Cloudy", icon: "⛅", humidity: 50, windSpeed: 14, precipitation: 10 },
      { date: "2024-01-19", day: "Friday", high: 79, low: 68, condition: "Cloudy", icon: "☁️", humidity: 58, windSpeed: 16, precipitation: 30 },
      { date: "2024-01-20", day: "Saturday", high: 81, low: 69, condition: "Partly Cloudy", icon: "⛅", humidity: 52, windSpeed: 11, precipitation: 15 }
    ]
  },
  "Paris": {
    current: {
      location: "Paris",
      country: "France",
      temperature: 64,
      feelsLike: 62,
      condition: "Partly Cloudy",
      icon: "⛅",
      humidity: 70,
      windSpeed: 9,
      pressure: 1015,
      visibility: 11,
      uvIndex: 4,
      sunrise: "08:00",
      sunset: "17:30",
      lastUpdated: "2024-01-15 14:30"
    },
    forecast: [
      { date: "2024-01-16", day: "Today", high: 66, low: 54, condition: "Partly Cloudy", icon: "⛅", humidity: 70, windSpeed: 9, precipitation: 15 },
      { date: "2024-01-17", day: "Tomorrow", high: 68, low: 56, condition: "Sunny", icon: "☀️", humidity: 65, windSpeed: 7, precipitation: 5 },
      { date: "2024-01-18", day: "Thursday", high: 63, low: 51, condition: "Cloudy", icon: "☁️", humidity: 75, windSpeed: 11, precipitation: 40 },
      { date: "2024-01-19", day: "Friday", high: 61, low: 49, condition: "Rainy", icon: "🌧️", humidity: 85, windSpeed: 13, precipitation: 80 },
      { date: "2024-01-20", day: "Saturday", high: 64, low: 52, condition: "Partly Cloudy", icon: "⛅", humidity: 68, windSpeed: 8, precipitation: 20 }
    ]
  }
};

export const popularCities = [
  "New York", "London", "Tokyo", "Sydney", "Paris", 
  "Los Angeles", "Chicago", "Miami", "Berlin", "Rome"
];