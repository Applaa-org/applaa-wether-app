import { ArrowRight, Cloud, MapPin, Sun, Wind } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { MadeWithApplaa } from '@/components/made-with-applaa';
import { useNavigate } from '@tanstack/react-router';

const Index = () => {
  const navigate = useNavigate();

  const features = [
    {
      icon: <Sun className="w-8 h-8 text-yellow-500" />,
      title: "Real-time Weather",
      description: "Get current weather conditions with detailed metrics"
    },
    {
      icon: <Cloud className="w-8 h-8 text-blue-500" />,
      title: "5-Day Forecast",
      description: "Plan ahead with accurate 5-day weather predictions"
    },
    {
      icon: <MapPin className="w-8 h-8 text-green-500" />,
      title: "Location Search",
      description: "Search for weather in any city around the world"
    },
    {
      icon: <Wind className="w-8 h-8 text-purple-500" />,
      title: "Detailed Metrics",
      description: "Wind speed, humidity, UV index, and more"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-100 via-indigo-50 to-purple-100">
      {/* Hero Section */}
      <div className="container mx-auto px-4 py-16">
        <div className="text-center max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-6">
            Weather Dashboard
          </h1>
          <p className="text-xl text-gray-600 mb-8 leading-relaxed">
            Stay informed with real-time weather data, detailed forecasts, and beautiful visualizations. 
            Search any city and get comprehensive weather information at your fingertips.
          </p>
          <Button 
            size="lg" 
            className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white px-8 py-6 text-lg"
            onClick={() => navigate({ to: '/weather' })}
          >
            View Weather Dashboard
            <ArrowRight className="ml-2 w-5 h-5" />
          </Button>
        </div>
      </div>

      {/* Features Section */}
      <div className="container mx-auto px-4 py-16">
        <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">
          Powerful Features
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <Card key={index} className="bg-white/80 backdrop-blur-sm border-0 shadow-lg hover:shadow-xl transition-shadow">
              <CardHeader>
                <div className="flex items-center justify-center w-16 h-16 bg-gradient-to-r from-blue-100 to-purple-100 rounded-full mx-auto mb-4">
                  {feature.icon}
                </div>
                <CardTitle className="text-center text-gray-800">
                  {feature.title}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-center text-gray-600">
                  {feature.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* CTA Section */}
      <div className="container mx-auto px-4 py-16">
        <Card className="bg-gradient-to-r from-blue-500 to-purple-600 border-0 shadow-2xl">
          <CardContent className="p-12 text-center">
            <h2 className="text-3xl font-bold text-white mb-4">
              Ready to Explore the Weather?
            </h2>
            <p className="text-blue-100 mb-8 text-lg">
              Get started with our comprehensive weather dashboard and never be caught off guard by the weather again.
            </p>
            <Button 
              size="lg" 
              variant="secondary"
              className="bg-white text-blue-600 hover:bg-gray-100 px-8 py-6 text-lg"
              onClick={() => navigate({ to: '/weather' })}
            >
              Launch Weather Dashboard
            </Button>
          </CardContent>
        </Card>
      </div>

      <MadeWithApplaa />
    </div>
  );
};

export default Index;