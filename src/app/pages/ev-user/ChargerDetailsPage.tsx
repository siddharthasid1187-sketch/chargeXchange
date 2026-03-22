import { useNavigate, useParams } from 'react-router';
import { MapPin, Zap, Clock, User, ArrowLeft, Calendar } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { Card } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Badge } from '../../components/ui/badge';
import { Separator } from '../../components/ui/separator';

export default function ChargerDetailsPage() {
  const navigate = useNavigate();
  const { chargerId } = useParams<{ chargerId: string }>();
  const { chargers } = useApp();

  const charger = chargers.find(c => c.id === chargerId);

  if (!charger) {
    return (
      <div className="p-6 text-center">
        <p>Charger not found</p>
        <Button onClick={() => navigate('/ev-user/map')}>Back to Map</Button>
      </div>
    );
  }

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

  const estimatedChargingTime = Math.round(50 / (charger.powerOutput / 60)); // Rough estimate
  const estimatedCost = (50 * charger.pricePerKwh).toFixed(2);

  return (
    <div className="pb-20">
      {/* Header */}
      <div className="bg-gradient-to-br from-[#0D1B2A] to-[#1B3A4B] text-white p-6">
        <Button 
          variant="ghost" 
          size="sm" 
          className="text-white hover:bg-white hover:bg-opacity-10 mb-4"
          onClick={() => navigate(-1)}
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back
        </Button>

        <h1 className="text-2xl font-bold mb-2">{charger.name}</h1>
        <div className="flex items-center gap-2">
          <MapPin className="w-4 h-4" />
          <p className="text-gray-300">{charger.location.address}</p>
        </div>
      </div>

      <div className="p-6 space-y-6">
        {/* Status and Type */}
        <Card className="p-4">
          <div className="flex items-center justify-between mb-4">
            <Badge className={`${getStatusColor(charger.status)} hover:${getStatusColor(charger.status)}`}>
              {charger.status.toUpperCase()}
            </Badge>
            <Badge variant="outline" className="text-[#0D1B2A] border-[#0D1B2A]">
              {charger.chargerType.toUpperCase()} CHARGE
            </Badge>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="text-center p-3 bg-gray-50 rounded-lg">
              <Zap className="w-6 h-6 text-[#00E676] mx-auto mb-2" />
              <p className="text-2xl font-bold text-[#0D1B2A]">{charger.powerOutput}</p>
              <p className="text-xs text-gray-600">kW Output</p>
            </div>

            <div className="text-center p-3 bg-gray-50 rounded-lg">
              <MapPin className="w-6 h-6 text-[#00E676] mx-auto mb-2" />
              <p className="text-2xl font-bold text-[#0D1B2A]">{charger.distance}</p>
              <p className="text-xs text-gray-600">km Away</p>
            </div>
          </div>
        </Card>

        {/* Pricing */}
        <Card className="p-4">
          <h2 className="font-semibold text-[#0D1B2A] mb-3">Pricing</h2>
          <div className="flex items-end gap-2 mb-2">
            <span className="text-4xl font-bold text-[#00E676]">₹{charger.pricePerKwh}</span>
            <span className="text-gray-600 mb-2">per kWh</span>
          </div>

          <div className="bg-gray-50 rounded-lg p-3 space-y-2 text-sm">
            <div className="flex items-center justify-between">
              <span className="text-gray-600">Estimated charge (50 kWh)</span>
              <span className="font-semibold text-[#0D1B2A]">₹{estimatedCost}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-gray-600">Estimated time</span>
              <span className="font-semibold text-[#0D1B2A]">{estimatedChargingTime} min</span>
            </div>
          </div>
        </Card>

        {/* Owner Info */}
        <Card className="p-4">
          <h2 className="font-semibold text-[#0D1B2A] mb-3">Charger Owner</h2>
          <div className="flex items-center gap-3">
            <div className="bg-[#00E676] bg-opacity-10 p-3 rounded-full">
              <User className="w-6 h-6 text-[#00E676]" />
            </div>
            <div>
              <p className="font-semibold text-[#0D1B2A]">{charger.ownerName}</p>
              <p className="text-sm text-gray-600">Verified Owner</p>
            </div>
          </div>
        </Card>

        {/* Location Map Placeholder */}
        <Card className="p-4">
          <h2 className="font-semibold text-[#0D1B2A] mb-3">Location</h2>
          <div className="bg-gradient-to-br from-gray-200 to-gray-300 h-48 rounded-lg flex items-center justify-center relative overflow-hidden">
            <div className="absolute inset-0 opacity-20" 
                 style={{
                   backgroundImage: `
                     linear-gradient(#0D1B2A 1px, transparent 1px),
                     linear-gradient(90deg, #0D1B2A 1px, transparent 1px)
                   `,
                   backgroundSize: '30px 30px'
                 }}
            />
            <div className="relative z-10">
              <div className="bg-[#00E676] p-4 rounded-full">
                <MapPin className="w-8 h-8 text-white" />
              </div>
            </div>
          </div>
          <p className="text-sm text-gray-600 mt-3">{charger.location.address}</p>
        </Card>

        {/* Action Buttons */}
        {charger.status === 'available' && (
          <div className="space-y-3">
            <Button 
              className="w-full bg-[#00E676] hover:bg-[#00D16A] text-[#0D1B2A]"
              size="lg"
              onClick={() => navigate(`/ev-user/book/${charger.id}`)}
            >
              <Calendar className="w-5 h-5 mr-2" />
              Book Charging Slot
            </Button>
            
            <Button 
              variant="outline" 
              className="w-full"
              size="lg"
            >
              Get Directions
            </Button>
          </div>
        )}

        {charger.status === 'occupied' && (
          <Card className="p-4 bg-red-50 border-red-200">
            <p className="text-center text-red-700 font-semibold">
              This charger is currently occupied
            </p>
            <p className="text-center text-sm text-red-600 mt-1">
              Check back later or find another charger
            </p>
          </Card>
        )}

        {charger.status === 'reserved' && (
          <Card className="p-4 bg-yellow-50 border-yellow-200">
            <p className="text-center text-yellow-700 font-semibold">
              This charger is currently reserved
            </p>
            <p className="text-center text-sm text-yellow-600 mt-1">
              Available after the current reservation
            </p>
          </Card>
        )}
      </div>
    </div>
  );
}