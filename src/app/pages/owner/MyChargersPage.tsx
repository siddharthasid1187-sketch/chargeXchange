import { useState } from 'react';
import { useNavigate } from 'react-router';
import { BatteryCharging, MapPin, Zap, DollarSign, Power, Settings } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { Card } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Badge } from '../../components/ui/badge';
import { Switch } from '../../components/ui/switch';
import { Charger } from '../../types';

export default function MyChargersPage() {
  const navigate = useNavigate();
  const { user, chargers, updateCharger } = useApp();

  // Filter chargers owned by current user
  const myChargers = chargers.filter(c => c.ownerId === user?.id);

  const toggleChargerStatus = (chargerId: string) => {
    const charger = chargers.find(c => c.id === chargerId);
    if (charger) {
      updateCharger(chargerId, {
        status: charger.status === 'available' ? 'occupied' : 'available',
      });
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'available':
        return 'bg-[#00E676] text-[#0D1B2A]';
      case 'occupied':
        return 'bg-red-500 text-white';
      case 'reserved':
        return 'bg-yellow-500 text-[#0D1B2A]';
      default:
        return 'bg-gray-500 text-white';
    }
  };

  return (
    <div className="pb-20">
      {/* Header */}
      <div className="bg-gradient-to-br from-[#0D1B2A] to-[#1B3A4B] text-white p-6">
        <h1 className="text-2xl font-bold mb-2">My Chargers</h1>
        <p className="text-gray-300">Manage your charging stations</p>

        <div className="grid grid-cols-3 gap-4 mt-6">
          <div className="text-center">
            <p className="text-2xl font-bold">{myChargers.length}</p>
            <p className="text-xs text-gray-300">Total</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold">{myChargers.filter(c => c.status === 'available').length}</p>
            <p className="text-xs text-gray-300">Available</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold">{myChargers.filter(c => c.status === 'occupied').length}</p>
            <p className="text-xs text-gray-300">Active</p>
          </div>
        </div>
      </div>

      <div className="p-6 space-y-4">
        {myChargers.map((charger) => (
          <Card key={charger.id} className="p-4">
            {/* Charger Header */}
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-start gap-3">
                <div className={`p-3 rounded-full ${
                  charger.status === 'available'
                    ? 'bg-[#00E676] bg-opacity-10'
                    : 'bg-red-500 bg-opacity-10'
                }`}>
                  <BatteryCharging className={`w-6 h-6 ${
                    charger.status === 'available' ? 'text-[#00E676]' : 'text-red-500'
                  }`} />
                </div>
                <div>
                  <h3 className="font-bold text-[#0D1B2A] mb-1">{charger.name}</h3>
                  <div className="flex items-center gap-2 text-xs text-gray-600 mb-2">
                    <MapPin className="w-3 h-3" />
                    <span>{charger.location.address}</span>
                  </div>
                  <Badge className={`${getStatusColor(charger.status)} hover:${getStatusColor(charger.status)}`}>
                    {charger.status.toUpperCase()}
                  </Badge>
                </div>
              </div>

              <Button size="sm" variant="ghost">
                <Settings className="w-4 h-4" />
              </Button>
            </div>

            {/* Charger Stats */}
            <div className="grid grid-cols-3 gap-4 mb-4">
              <div className="bg-gray-50 p-3 rounded-lg text-center">
                <Zap className="w-5 h-5 text-[#00E676] mx-auto mb-1" />
                <p className="text-lg font-bold text-[#0D1B2A]">{charger.powerOutput}</p>
                <p className="text-xs text-gray-600">kW</p>
              </div>

              <div className="bg-gray-50 p-3 rounded-lg text-center">
                <DollarSign className="w-5 h-5 text-[#00E676] mx-auto mb-1" />
                <p className="text-lg font-bold text-[#0D1B2A]">₹{charger.pricePerKwh}</p>
                <p className="text-xs text-gray-600">per kWh</p>
              </div>

              <div className="bg-gray-50 p-3 rounded-lg text-center">
                <Power className="w-5 h-5 text-blue-500 mx-auto mb-1" />
                <p className="text-lg font-bold text-[#0D1B2A] uppercase text-xs">
                  {charger.chargerType}
                </p>
                <p className="text-xs text-gray-600">Type</p>
              </div>
            </div>

            {/* Today's Stats */}
            <div className="bg-[#00E676] bg-opacity-5 rounded-lg p-3 mb-4">
              <p className="text-xs font-semibold text-gray-600 mb-2">Today's Activity</p>
              <div className="grid grid-cols-3 gap-2 text-center">
                <div>
                  <p className="text-lg font-bold text-[#0D1B2A]">3</p>
                  <p className="text-xs text-gray-600">Sessions</p>
                </div>
                <div>
                  <p className="text-lg font-bold text-[#0D1B2A]">145</p>
                  <p className="text-xs text-gray-600">kWh</p>
                </div>
                <div>
                  <p className="text-lg font-bold text-[#00E676]">₹2850</p>
                  <p className="text-xs text-gray-600">Earned</p>
                </div>
              </div>
            </div>

            {/* Controls */}
            <div className="flex items-center justify-between pt-3 border-t">
              <div className="flex items-center gap-3">
                <Power className={`w-5 h-5 ${
                  charger.status === 'available' ? 'text-[#00E676]' : 'text-gray-400'
                }`} />
                <div>
                  <p className="text-sm font-semibold text-[#0D1B2A]">Charger Active</p>
                  <p className="text-xs text-gray-600">
                    {charger.status === 'available' ? 'Available for booking' : 'Currently in use'}
                  </p>
                </div>
              </div>
              <Switch
                checked={charger.status === 'available'}
                onCheckedChange={() => toggleChargerStatus(charger.id)}
              />
            </div>
          </Card>
        ))}

        {myChargers.length === 0 && (
          <div className="text-center py-12">
            <BatteryCharging className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <p className="text-gray-600 mb-4">No chargers registered yet</p>
            <Button
              className="bg-[#0D1B2A] hover:bg-[#1B3A4B]"
              onClick={() => navigate('/owner/register-charger')}
            >
              Register Your First Charger
            </Button>
          </div>
        )}

        {myChargers.length > 0 && (
          <Button
            className="w-full bg-[#0D1B2A] hover:bg-[#1B3A4B]"
            size="lg"
            onClick={() => navigate('/owner/register-charger')}
          >
            + Add New Charger
          </Button>
        )}
      </div>
    </div>
  );
}