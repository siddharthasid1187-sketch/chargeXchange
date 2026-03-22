import { useState } from 'react';
import { useNavigate } from 'react-router';
import { MapPin, Filter, Navigation } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { Card } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Badge } from '../../components/ui/badge';
import { Charger, ChargerStatus } from '../../types';

export default function MapPage() {
  const navigate = useNavigate();
  const { chargers, setSelectedCharger } = useApp();
  const [filterStatus, setFilterStatus] = useState<ChargerStatus | 'all'>('all');

  const filteredChargers = filterStatus === 'all' 
    ? chargers 
    : chargers.filter(c => c.status === filterStatus);

  const handleChargerClick = (charger: Charger) => {
    setSelectedCharger(charger);
    navigate(`/ev-user/charger/${charger.id}`);
  };

  const getStatusColor = (status: ChargerStatus) => {
    switch (status) {
      case 'available':
        return 'bg-[#00E676]';
      case 'occupied':
        return 'bg-red-500';
      case 'reserved':
        return 'bg-yellow-500';
      default:
        return 'bg-gray-500';
    }
  };

  // Empty state when no chargers
  if (chargers.length === 0) {
    return (
      <div className="pb-20 h-screen flex flex-col">
        <div className="bg-white border-b p-4">
          <h1 className="text-xl font-bold text-[#0D1B2A]">Charging Stations</h1>
        </div>
        <div className="flex-1 flex items-center justify-center p-8">
          <Card className="p-8 text-center max-w-md">
            <MapPin className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h2 className="text-xl font-bold text-[#0D1B2A] mb-2">No Chargers Available</h2>
            <p className="text-gray-600">
              No charging stations have been registered yet. Chargers uploaded by owners will appear here.
            </p>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="pb-20 h-screen flex flex-col">
      {/* Map Header */}
      <div className="bg-white border-b p-4">
        <div className="flex items-center justify-between mb-3">
          <h1 className="text-xl font-bold text-[#0D1B2A]">Charging Stations</h1>
          <Button size="sm" variant="outline">
            <Navigation className="w-4 h-4 mr-2" />
            My Location
          </Button>
        </div>

        {/* Status Filters */}
        <div className="flex gap-2 overflow-x-auto pb-2">
          <Button
            size="sm"
            variant={filterStatus === 'all' ? 'default' : 'outline'}
            onClick={() => setFilterStatus('all')}
            className={filterStatus === 'all' ? 'bg-[#0D1B2A]' : ''}
          >
            All ({chargers.length})
          </Button>
          <Button
            size="sm"
            variant={filterStatus === 'available' ? 'default' : 'outline'}
            onClick={() => setFilterStatus('available')}
            className={filterStatus === 'available' ? 'bg-[#00E676] text-[#0D1B2A] hover:bg-[#00D16A]' : ''}
          >
            Available ({chargers.filter(c => c.status === 'available').length})
          </Button>
          <Button
            size="sm"
            variant={filterStatus === 'occupied' ? 'default' : 'outline'}
            onClick={() => setFilterStatus('occupied')}
            className={filterStatus === 'occupied' ? 'bg-red-500 hover:bg-red-600' : ''}
          >
            Occupied ({chargers.filter(c => c.status === 'occupied').length})
          </Button>
          <Button
            size="sm"
            variant={filterStatus === 'reserved' ? 'default' : 'outline'}
            onClick={() => setFilterStatus('reserved')}
            className={filterStatus === 'reserved' ? 'bg-yellow-500 hover:bg-yellow-600' : ''}
          >
            Reserved ({chargers.filter(c => c.status === 'reserved').length})
          </Button>
        </div>
      </div>

      {/* Map Area (Simulated) */}
      <div className="flex-1 bg-gray-100 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-gray-200 to-gray-300">
          {/* Grid pattern to simulate map */}
          <div className="absolute inset-0 opacity-20" 
               style={{
                 backgroundImage: `
                   linear-gradient(#0D1B2A 1px, transparent 1px),
                   linear-gradient(90deg, #0D1B2A 1px, transparent 1px)
                 `,
                 backgroundSize: '50px 50px'
               }}
          />

          {/* Charger Markers */}
          {filteredChargers.map((charger, index) => {
            const top = 20 + (index * 15) % 60;
            const left = 15 + (index * 20) % 70;
            
            return (
              <div
                key={charger.id}
                className="absolute transform -translate-x-1/2 -translate-y-1/2 cursor-pointer animate-bounce"
                style={{ 
                  top: `${top}%`, 
                  left: `${left}%`,
                  animationDelay: `${index * 0.1}s`
                }}
                onClick={() => handleChargerClick(charger)}
              >
                <div className={`${getStatusColor(charger.status)} p-3 rounded-full shadow-lg relative`}>
                  <MapPin className="w-5 h-5 text-white" />
                  {charger.status === 'available' && (
                    <div className="absolute -top-1 -right-1 w-3 h-3 bg-white rounded-full animate-ping" />
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Legend */}
        <div className="absolute bottom-4 left-4 bg-white rounded-lg p-3 shadow-lg">
          <p className="text-xs font-semibold text-gray-600 mb-2">Status</p>
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-xs">
              <div className="w-3 h-3 rounded-full bg-[#00E676]" />
              <span>Available</span>
            </div>
            <div className="flex items-center gap-2 text-xs">
              <div className="w-3 h-3 rounded-full bg-red-500" />
              <span>Occupied</span>
            </div>
            <div className="flex items-center gap-2 text-xs">
              <div className="w-3 h-3 rounded-full bg-yellow-500" />
              <span>Reserved</span>
            </div>
          </div>
        </div>
      </div>

      {/* Charger List */}
      <div className="bg-white border-t max-h-64 overflow-y-auto">
        <div className="p-4 space-y-3">
          {filteredChargers.map((charger) => (
            <Card 
              key={charger.id}
              className="p-3 cursor-pointer hover:shadow-md transition-shadow"
              onClick={() => handleChargerClick(charger)}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-start gap-3 flex-1">
                  <div className={`${getStatusColor(charger.status)} p-2 rounded-full`}>
                    <MapPin className="w-4 h-4 text-white" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-semibold text-[#0D1B2A] truncate">{charger.name}</h3>
                    <p className="text-xs text-gray-600 truncate">{charger.location.address}</p>
                    <div className="flex items-center gap-2 mt-1">
                      <Badge variant="outline" className="text-xs">
                        {charger.chargerType}
                      </Badge>
                      <span className="text-xs text-gray-600">{charger.distance} km</span>
                    </div>
                  </div>
                </div>
                <div className="text-right ml-2">
                  <p className="font-bold text-[#00E676] text-sm">₹{charger.pricePerKwh}</p>
                  <p className="text-xs text-gray-600">per kWh</p>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}