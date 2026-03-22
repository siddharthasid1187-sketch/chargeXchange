import { useState } from 'react';
import { useNavigate, useParams } from 'react-router';
import { Calendar, Clock, DollarSign, ArrowLeft, Zap } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { Card } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Label } from '../../components/ui/label';
import { Input } from '../../components/ui/input';
import { Slider } from '../../components/ui/slider';
import { toast } from 'sonner';

export default function BookingPage() {
  const navigate = useNavigate();
  const { chargerId } = useParams<{ chargerId: string }>();
  const { chargers, user, addBooking } = useApp();
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
  const [selectedTime, setSelectedTime] = useState('10:00');
  const [energyNeeded, setEnergyNeeded] = useState([50]);

  const charger = chargers.find(c => c.id === chargerId);

  if (!charger) {
    return (
      <div className="p-6 text-center">
        <p>Charger not found</p>
        <Button onClick={() => navigate('/ev-user/map')}>Back to Map</Button>
      </div>
    );
  }

  const estimatedTime = Math.round(energyNeeded[0] / (charger.powerOutput / 60));
  const estimatedCost = (energyNeeded[0] * charger.pricePerKwh).toFixed(2);
  const endTime = new Date(`${selectedDate}T${selectedTime}`);
  endTime.setMinutes(endTime.getMinutes() + estimatedTime);

  const handleBooking = () => {
    const booking = {
      id: `booking-${Date.now()}`,
      chargerId: charger.id,
      userId: user!.id,
      userName: user!.name,
      startTime: new Date(`${selectedDate}T${selectedTime}`),
      endTime: endTime,
      estimatedCost: parseFloat(estimatedCost),
      status: 'confirmed' as const,
    };

    addBooking(booking);
    toast.success('Booking confirmed!', {
      description: `Your charging slot has been reserved for ${selectedDate} at ${selectedTime}`,
    });

    setTimeout(() => {
      navigate('/ev-user/history');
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

        <h1 className="text-2xl font-bold mb-2">Book Charging Slot</h1>
        <p className="text-gray-300">{charger.name}</p>
      </div>

      <div className="p-6 space-y-6">
        {/* Date & Time Selection */}
        <Card className="p-4">
          <h2 className="font-semibold text-[#0D1B2A] mb-4">Select Date & Time</h2>
          
          <div className="space-y-4">
            <div>
              <Label htmlFor="date" className="flex items-center gap-2 mb-2">
                <Calendar className="w-4 h-4" />
                Date
              </Label>
              <Input
                id="date"
                type="date"
                value={selectedDate}
                onChange={(e) => setSelectedDate(e.target.value)}
                min={new Date().toISOString().split('T')[0]}
              />
            </div>

            <div>
              <Label htmlFor="time" className="flex items-center gap-2 mb-2">
                <Clock className="w-4 h-4" />
                Start Time
              </Label>
              <Input
                id="time"
                type="time"
                value={selectedTime}
                onChange={(e) => setSelectedTime(e.target.value)}
              />
            </div>
          </div>
        </Card>

        {/* Energy Requirements */}
        <Card className="p-4">
          <h2 className="font-semibold text-[#0D1B2A] mb-4">Energy Requirements</h2>
          
          <div className="space-y-4">
            <div>
              <div className="flex items-center justify-between mb-3">
                <Label className="flex items-center gap-2">
                  <Zap className="w-4 h-4" />
                  Energy Needed
                </Label>
                <span className="text-2xl font-bold text-[#00E676]">{energyNeeded[0]} kWh</span>
              </div>
              <Slider
                value={energyNeeded}
                onValueChange={setEnergyNeeded}
                max={100}
                min={10}
                step={5}
                className="mb-2"
              />
              <div className="flex justify-between text-xs text-gray-600">
                <span>10 kWh</span>
                <span>100 kWh</span>
              </div>
            </div>

            <div className="bg-gray-50 rounded-lg p-3 space-y-2">
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-600">Power Output</span>
                <span className="font-semibold text-[#0D1B2A]">{charger.powerOutput} kW</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-600">Estimated Time</span>
                <span className="font-semibold text-[#0D1B2A]">{estimatedTime} minutes</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-600">End Time (approx.)</span>
                <span className="font-semibold text-[#0D1B2A]">
                  {endTime.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })}
                </span>
              </div>
            </div>
          </div>
        </Card>

        {/* Cost Summary */}
        <Card className="p-4 bg-[#00E676] bg-opacity-10 border-[#00E676]">
          <h2 className="font-semibold text-[#0D1B2A] mb-4">Cost Summary</h2>
          
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-gray-600">Energy</span>
              <span className="font-semibold text-[#0D1B2A]">{energyNeeded[0]} kWh</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-gray-600">Price per kWh</span>
              <span className="font-semibold text-[#0D1B2A]">₹{charger.pricePerKwh}</span>
            </div>
            <div className="h-px bg-[#00E676] opacity-30" />
            <div className="flex items-center justify-between">
              <span className="text-lg font-bold text-[#0D1B2A]">Estimated Total</span>
              <span className="text-3xl font-bold text-[#00E676]">₹{estimatedCost}</span>
            </div>
          </div>
        </Card>

        {/* Booking Summary */}
        <Card className="p-4 bg-gray-50">
          <h3 className="font-semibold text-[#0D1B2A] mb-3">Booking Summary</h3>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-gray-600">Charger</span>
              <span className="font-medium text-[#0D1B2A]">{charger.name}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Date</span>
              <span className="font-medium text-[#0D1B2A]">
                {new Date(selectedDate).toLocaleDateString('en-US', { 
                  weekday: 'short', 
                  month: 'short', 
                  day: 'numeric' 
                })}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Time Slot</span>
              <span className="font-medium text-[#0D1B2A]">
                {selectedTime} - {endTime.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })}
              </span>
            </div>
          </div>
        </Card>

        {/* Confirm Button */}
        <Button 
          className="w-full bg-[#00E676] hover:bg-[#00D16A] text-[#0D1B2A]"
          size="lg"
          onClick={handleBooking}
        >
          <DollarSign className="w-5 h-5 mr-2" />
          Confirm Booking - ₹{estimatedCost}
        </Button>

        <p className="text-xs text-center text-gray-600">
          Payment will be processed via blockchain smart contract after charging is complete
        </p>
      </div>
    </div>
  );
}