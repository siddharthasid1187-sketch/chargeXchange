import { useState } from 'react';
import { useNavigate } from 'react-router';
import { BatteryCharging, MapPin, Zap, DollarSign, ArrowLeft } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { Card } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { Label } from '../../components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../../components/ui/select';
import { Textarea } from '../../components/ui/textarea';
import { toast } from 'sonner';

export default function RegisterChargerPage() {
  const navigate = useNavigate();
  const { user, addCharger } = useApp();
  const [formData, setFormData] = useState({
    name: '',
    address: '',
    chargerType: '',
    powerOutput: '',
    pricePerKwh: '',
    latitude: '',
    longitude: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.name || !formData.address || !formData.chargerType || !formData.powerOutput || !formData.pricePerKwh) {
      toast.error('Please fill in all fields');
      return;
    }

    if (!user) {
      toast.error('You must be logged in to register a charger');
      return;
    }

    // Generate random coordinates if not provided (for demo purposes)
    const lat = formData.latitude ? parseFloat(formData.latitude) : 28.6 + Math.random() * 0.5;
    const lng = formData.longitude ? parseFloat(formData.longitude) : 77.2 + Math.random() * 0.5;

    // Create new charger
    const newCharger = {
      id: `charger-${Date.now()}`,
      name: formData.name,
      ownerId: user.id,
      ownerName: user.name,
      location: {
        lat: lat,
        lng: lng,
        address: formData.address,
      },
      pricePerKwh: parseFloat(formData.pricePerKwh),
      chargerType: formData.chargerType as 'fast' | 'standard',
      powerOutput: parseInt(formData.powerOutput),
      status: 'available' as const,
      distance: Math.random() * 10 + 0.5, // Random distance for demo
    };

    addCharger(newCharger);

    toast.success('Charger registered successfully!', {
      description: 'Your charger is now available for EV users',
    });

    setTimeout(() => {
      navigate('/owner/chargers');
    }, 1500);
  };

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

        <h1 className="text-2xl font-bold mb-2">Register Charger</h1>
        <p className="text-gray-300">Add a new charging station to your network</p>
      </div>

      <form onSubmit={handleSubmit} className="p-6 space-y-6">
        {/* Basic Information */}
        <Card className="p-4">
          <h2 className="font-semibold text-[#0D1B2A] mb-4 flex items-center gap-2">
            <BatteryCharging className="w-5 h-5" />
            Basic Information
          </h2>

          <div className="space-y-4">
            <div>
              <Label htmlFor="name">Charger Name *</Label>
              <Input
                id="name"
                placeholder="e.g., Downtown Plaza Charger"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="mt-1"
              />
            </div>

            <div>
              <Label htmlFor="chargerType">Charger Type *</Label>
              <Select
                value={formData.chargerType}
                onValueChange={(value) => setFormData({ ...formData, chargerType: value })}
              >
                <SelectTrigger className="mt-1">
                  <SelectValue placeholder="Select charger type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="standard">Standard Charger</SelectItem>
                  <SelectItem value="fast">Fast Charger</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label htmlFor="powerOutput">Power Output (kW) *</Label>
              <div className="relative mt-1">
                <Zap className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                <Input
                  id="powerOutput"
                  type="number"
                  placeholder="e.g., 150"
                  value={formData.powerOutput}
                  onChange={(e) => setFormData({ ...formData, powerOutput: e.target.value })}
                  className="pl-10"
                />
              </div>
              <p className="text-xs text-gray-600 mt-1">
                Standard: 50-75 kW, Fast: 150-350 kW
              </p>
            </div>
          </div>
        </Card>

        {/* Location */}
        <Card className="p-4">
          <h2 className="font-semibold text-[#0D1B2A] mb-4 flex items-center gap-2">
            <MapPin className="w-5 h-5" />
            Location
          </h2>

          <div className="space-y-4">
            <div>
              <Label htmlFor="address">Address *</Label>
              <Textarea
                id="address"
                placeholder="Enter full address including street, city, and zip code"
                value={formData.address}
                onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                className="mt-1"
                rows={3}
              />
            </div>

            {/* Map Placeholder */}
            <div className="bg-gradient-to-br from-gray-200 to-gray-300 h-48 rounded-lg flex items-center justify-center relative overflow-hidden">
              <div
                className="absolute inset-0 opacity-20"
                style={{
                  backgroundImage: `
                    linear-gradient(#0D1B2A 1px, transparent 1px),
                    linear-gradient(90deg, #0D1B2A 1px, transparent 1px)
                  `,
                  backgroundSize: '30px 30px',
                }}
              />
              <div className="relative z-10">
                <div className="bg-[#0D1B2A] p-4 rounded-full">
                  <MapPin className="w-8 h-8 text-white" />
                </div>
              </div>
            </div>
            <p className="text-xs text-gray-600">
              Location will be displayed on the map for EV users
            </p>
          </div>
        </Card>

        {/* Pricing */}
        <Card className="p-4">
          <h2 className="font-semibold text-[#0D1B2A] mb-4 flex items-center gap-2">
            <DollarSign className="w-5 h-5" />
            Pricing
          </h2>

          <div className="space-y-4">
            <div>
              <Label htmlFor="pricePerKwh">Price per kWh ($) *</Label>
              <div className="relative mt-1">
                <DollarSign className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                <Input
                  id="pricePerKwh"
                  type="number"
                  step="0.01"
                  placeholder="e.g., 0.35"
                  value={formData.pricePerKwh}
                  onChange={(e) => setFormData({ ...formData, pricePerKwh: e.target.value })}
                  className="pl-10"
                />
              </div>
              <p className="text-xs text-gray-600 mt-1">
                Average market rate: ₹15 - ₹22 per kWh
              </p>
            </div>

            {/* Pricing Preview */}
            {formData.pricePerKwh && (
              <div className="bg-[#00E676] bg-opacity-10 rounded-lg p-4">
                <p className="text-xs font-semibold text-gray-600 mb-3">Estimated Earnings</p>
                <div className="grid grid-cols-3 gap-2 text-center">
                  <div>
                    <p className="text-lg font-bold text-[#0D1B2A]">
                      ₹{(parseFloat(formData.pricePerKwh) * 50).toFixed(2)}
                    </p>
                    <p className="text-xs text-gray-600">per 50 kWh</p>
                  </div>
                  <div>
                    <p className="text-lg font-bold text-[#0D1B2A]">
                      ₹{(parseFloat(formData.pricePerKwh) * 100).toFixed(2)}
                    </p>
                    <p className="text-xs text-gray-600">per 100 kWh</p>
                  </div>
                  <div>
                    <p className="text-lg font-bold text-[#00E676]">
                      ₹{(parseFloat(formData.pricePerKwh) * 500).toFixed(2)}
                    </p>
                    <p className="text-xs text-gray-600">per 500 kWh</p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </Card>

        {/* IoT Integration Info */}
        <Card className="p-4 bg-blue-50 border-blue-200">
          <h3 className="font-semibold text-[#0D1B2A] mb-2">IoT Integration</h3>
          <p className="text-sm text-gray-700 mb-3">
            Connect your charger to our IoT platform for real-time monitoring and automatic payment processing.
          </p>
          <div className="space-y-2 text-xs text-gray-600">
            <div className="flex items-center gap-2">
              <div className="w-1.5 h-1.5 bg-[#00E676] rounded-full"></div>
              <span>Real-time energy consumption tracking</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-1.5 h-1.5 bg-[#00E676] rounded-full"></div>
              <span>Automatic billing via smart contracts</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-1.5 h-1.5 bg-[#00E676] rounded-full"></div>
              <span>Remote charger control and monitoring</span>
            </div>
          </div>
        </Card>

        {/* Submit Button */}
        <div className="space-y-3">
          <Button
            type="submit"
            className="w-full bg-[#00E676] hover:bg-[#00D16A] text-[#0D1B2A]"
            size="lg"
          >
            Register Charger
          </Button>

          <p className="text-xs text-center text-gray-600">
            After registration, your charger will be reviewed and activated within 24 hours
          </p>
        </div>
      </form>
    </div>
  );
}