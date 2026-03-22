import { useNavigate } from 'react-router';
import { Battery, MapPin, Zap, Clock } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { Card } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Progress } from '../../components/ui/progress';
import { Badge } from '../../components/ui/badge';

export default function HomePage() {
  const navigate = useNavigate();
  const { user, chargers } = useApp();

  const availableChargers = chargers.filter(c => c.status === 'available');
  const nearestCharger = availableChargers[0];

  // Show empty state if no chargers available
  if (chargers.length === 0) {
    return (
      <div className="pb-20">
        {/* Header */}
        <div className="bg-gradient-to-br from-[#0D1B2A] to-[#1B3A4B] text-white p-6 rounded-b-3xl">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-2xl font-bold">Welcome back,</h1>
              <p className="text-gray-300">{user?.name}</p>
            </div>
            <div className="bg-white bg-opacity-10 p-3 rounded-full">
              <Battery className="w-6 h-6" />
            </div>
          </div>

          {/* Battery Status */}
          <Card className="bg-white bg-opacity-10 border-white border-opacity-20 p-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm">Current Battery</span>
              <span className="text-2xl font-bold">{user?.batteryLevel}%</span>
            </div>
            <Progress value={user?.batteryLevel} className="h-2 bg-white bg-opacity-20" />
            <p className="text-xs text-gray-300 mt-2">{user?.evModel}</p>
          </Card>
        </div>

        <div className="p-6">
          <Card className="p-8 text-center">
            <MapPin className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h2 className="text-xl font-bold text-[#0D1B2A] mb-2">No Chargers Available Yet</h2>
            <p className="text-gray-600 mb-4">
              Chargers uploaded by owners will appear here. Check back soon!
            </p>
            <Button 
              variant="outline"
              onClick={() => navigate('/ev-user/map')}
            >
              View Map
            </Button>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="pb-20">
      {/* Header */}
      <div className="bg-gradient-to-br from-[#0D1B2A] to-[#1B3A4B] text-white p-6 rounded-b-3xl">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-bold">Welcome back,</h1>
            <p className="text-gray-300">{user?.name}</p>
          </div>
          <div className="bg-white bg-opacity-10 p-3 rounded-full">
            <Battery className="w-6 h-6" />
          </div>
        </div>

        {/* Battery Status */}
        <Card className="bg-white bg-opacity-10 border-white border-opacity-20 p-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm">Current Battery</span>
            <span className="text-2xl font-bold">{user?.batteryLevel}%</span>
          </div>
          <Progress value={user?.batteryLevel} className="h-2 bg-white bg-opacity-20" />
          <p className="text-xs text-gray-300 mt-2">{user?.evModel}</p>
        </Card>
      </div>

      <div className="p-6 space-y-6">
        {/* Quick Stats */}
        <div className="grid grid-cols-3 gap-4">
          <Card className="p-4 text-center">
            <MapPin className="w-6 h-6 text-[#00E676] mx-auto mb-2" />
            <p className="text-2xl font-bold text-[#0D1B2A]">{availableChargers.length}</p>
            <p className="text-xs text-gray-600">Available</p>
          </Card>
          
          <Card className="p-4 text-center">
            <Zap className="w-6 h-6 text-[#00E676] mx-auto mb-2" />
            <p className="text-2xl font-bold text-[#0D1B2A]">{nearestCharger?.distance}km</p>
            <p className="text-xs text-gray-600">Nearest</p>
          </Card>
          
          <Card className="p-4 text-center">
            <Clock className="w-6 h-6 text-[#00E676] mx-auto mb-2" />
            <p className="text-2xl font-bold text-[#0D1B2A]">₹{nearestCharger?.pricePerKwh}</p>
            <p className="text-xs text-gray-600">per kWh</p>
          </Card>
        </div>

        {/* Recommended Charger */}
        <div>
          <h2 className="text-lg font-bold text-[#0D1B2A] mb-3">Recommended Charger</h2>
          
          <Card className="p-4">
            <div className="flex items-start justify-between mb-3">
              <div>
                <h3 className="font-bold text-[#0D1B2A]">{nearestCharger?.name}</h3>
                <p className="text-sm text-gray-600">{nearestCharger?.location.address}</p>
              </div>
              <Badge className="bg-[#00E676] text-[#0D1B2A] hover:bg-[#00E676]">
                {nearestCharger?.status}
              </Badge>
            </div>

            <div className="grid grid-cols-2 gap-4 mb-4">
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-gray-400" />
                <span className="text-sm text-gray-600">{nearestCharger?.distance} km away</span>
              </div>
              <div className="flex items-center gap-2">
                <Zap className="w-4 h-4 text-gray-400" />
                <span className="text-sm text-gray-600">{nearestCharger?.powerOutput} kW</span>
              </div>
            </div>

            <div className="flex items-center justify-between">
              <div>
                <p className="text-2xl font-bold text-[#00E676]">₹{nearestCharger?.pricePerKwh}</p>
                <p className="text-xs text-gray-600">per kWh</p>
              </div>
              <Button 
                className="bg-[#00E676] hover:bg-[#00D16A] text-[#0D1B2A]"
                onClick={() => navigate('/ev-user/map')}
              >
                View on Map
              </Button>
            </div>
          </Card>
        </div>

        {/* Nearby Charging Stations */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-lg font-bold text-[#0D1B2A]">Nearby Stations</h2>
            <Button 
              variant="ghost" 
              size="sm"
              onClick={() => navigate('/ev-user/map')}
            >
              View All
            </Button>
          </div>

          <div className="space-y-3">
            {availableChargers.slice(0, 3).map((charger) => (
              <Card 
                key={charger.id} 
                className="p-4 cursor-pointer hover:shadow-md transition-shadow"
                onClick={() => navigate(`/ev-user/charger/${charger.id}`)}
              >
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <h3 className="font-semibold text-[#0D1B2A] mb-1">{charger.name}</h3>
                    <div className="flex items-center gap-3 text-sm text-gray-600">
                      <span className="flex items-center gap-1">
                        <MapPin className="w-3 h-3" />
                        {charger.distance} km
                      </span>
                      <span className="flex items-center gap-1">
                        <Zap className="w-3 h-3" />
                        {charger.powerOutput} kW
                      </span>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-[#00E676]">₹{charger.pricePerKwh}</p>
                    <p className="text-xs text-gray-600">per kWh</p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}