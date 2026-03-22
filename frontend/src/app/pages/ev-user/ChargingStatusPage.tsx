import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router';
import { Battery, Zap, Clock, DollarSign, CheckCircle } from 'lucide-react';
import { Card } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Progress } from '../../components/ui/progress';
import { mockActiveSession } from '../../mock-data';

export default function ChargingStatusPage() {
  const navigate = useNavigate();
  const [session, setSession] = useState(mockActiveSession);
  const [isCharging, setIsCharging] = useState(true);

  // Simulate charging progress
  useEffect(() => {
    if (!isCharging || session.batteryProgress >= 100) return;

    const interval = setInterval(() => {
      setSession((prev) => {
        const newProgress = Math.min(prev.batteryProgress + 1, 100);
        const newEnergy = (newProgress / 100) * 50; // Assume 50 kWh total
        const newCost = newEnergy * 18; // ₹18 per kWh

        if (newProgress >= 100) {
          clearInterval(interval);
          setIsCharging(false);
        }

        return {
          ...prev,
          batteryProgress: newProgress,
          energyConsumed: parseFloat(newEnergy.toFixed(2)),
          cost: parseFloat(newCost.toFixed(2)),
        };
      });
    }, 500); // Update every 500ms for demo

    return () => clearInterval(interval);
  }, [isCharging]);

  const timeElapsed = Math.floor((Date.now() - session.startTime.getTime()) / 1000 / 60);
  const timeRemaining = isCharging ? Math.max(0, Math.floor((100 - session.batteryProgress) / 2)) : 0;

  const handleComplete = () => {
    navigate('/ev-user/payment', { 
      state: { 
        session,
        amount: session.cost 
      } 
    });
  };

  return (
    <div className="pb-20 min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <div className="p-6 space-y-6">
        {/* Header */}
        <div className="text-center pt-8 pb-4">
          <div className={`mx-auto w-24 h-24 rounded-full flex items-center justify-center mb-4 ${
            isCharging 
              ? 'bg-[#00E676] animate-pulse' 
              : 'bg-green-500'
          }`}>
            {isCharging ? (
              <Zap className="w-12 h-12 text-white" />
            ) : (
              <CheckCircle className="w-12 h-12 text-white" />
            )}
          </div>
          <h1 className="text-2xl font-bold text-[#0D1B2A] mb-2">
            {isCharging ? 'Charging in Progress' : 'Charging Complete!'}
          </h1>
          <p className="text-gray-600">{session.chargerName}</p>
        </div>

        {/* Battery Progress */}
        <Card className="p-6">
          <div className="text-center mb-4">
            <div className="relative inline-block">
              <Battery className="w-32 h-32 text-[#00E676]" />
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-3xl font-bold text-[#0D1B2A]">
                  {session.batteryProgress}%
                </span>
              </div>
            </div>
          </div>

          <Progress 
            value={session.batteryProgress} 
            className="h-4 mb-2"
          />
          
          <div className="flex justify-between text-sm text-gray-600">
            <span>0%</span>
            <span className="font-semibold text-[#00E676]">
              {isCharging ? 'Charging...' : 'Complete'}
            </span>
            <span>100%</span>
          </div>
        </Card>

        {/* Charging Stats */}
        <div className="grid grid-cols-2 gap-4">
          <Card className="p-4">
            <div className="flex items-center gap-3">
              <div className="bg-[#00E676] bg-opacity-10 p-3 rounded-full">
                <Zap className="w-6 h-6 text-[#00E676]" />
              </div>
              <div>
                <p className="text-2xl font-bold text-[#0D1B2A]">{session.energyConsumed}</p>
                <p className="text-xs text-gray-600">kWh Consumed</p>
              </div>
            </div>
          </Card>

          <Card className="p-4">
            <div className="flex items-center gap-3">
              <div className="bg-blue-500 bg-opacity-10 p-3 rounded-full">
                <Clock className="w-6 h-6 text-blue-500" />
              </div>
              <div>
                <p className="text-2xl font-bold text-[#0D1B2A]">{timeElapsed}</p>
                <p className="text-xs text-gray-600">Minutes</p>
              </div>
            </div>
          </Card>
        </div>

        {/* Time Details */}
        <Card className="p-4">
          <h3 className="font-semibold text-[#0D1B2A] mb-3">Time Details</h3>
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">Started</span>
              <span className="font-medium text-[#0D1B2A]">
                {session.startTime.toLocaleTimeString('en-US', { 
                  hour: '2-digit', 
                  minute: '2-digit' 
                })}
              </span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">Time Elapsed</span>
              <span className="font-medium text-[#0D1B2A]">{timeElapsed} min</span>
            </div>
            {isCharging && (
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Estimated Remaining</span>
                <span className="font-medium text-[#00E676]">{timeRemaining} min</span>
              </div>
            )}
          </div>
        </Card>

        {/* Cost Details */}
        <Card className="p-4 bg-[#00E676] bg-opacity-10 border-[#00E676]">
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-semibold text-[#0D1B2A]">Current Cost</h3>
            <DollarSign className="w-5 h-5 text-[#00E676]" />
          </div>
          
          <div className="text-center mb-3">
            <span className="text-5xl font-bold text-[#00E676]">₹{session.cost.toFixed(2)}</span>
          </div>

          <div className="flex justify-between text-sm text-gray-700">
            <span>{session.energyConsumed} kWh × ₹18/kWh</span>
          </div>
        </Card>

        {/* Charger Info */}
        <Card className="p-4 bg-gray-50">
          <h3 className="font-semibold text-[#0D1B2A] mb-3">Charger Information</h3>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-gray-600">Charger Name</span>
              <span className="font-medium text-[#0D1B2A]">{session.chargerName}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Power Output</span>
              <span className="font-medium text-[#0D1B2A]">150 kW</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Type</span>
              <span className="font-medium text-[#0D1B2A]">Fast Charge</span>
            </div>
          </div>
        </Card>

        {/* Action Buttons */}
        {!isCharging ? (
          <div className="space-y-3">
            <Button 
              className="w-full bg-[#00E676] hover:bg-[#00D16A] text-[#0D1B2A]"
              size="lg"
              onClick={handleComplete}
            >
              Complete & Pay - ₹{session.cost.toFixed(2)}
            </Button>
            <p className="text-xs text-center text-gray-600">
              Payment will be processed securely via blockchain
            </p>
          </div>
        ) : (
          <Button 
            variant="outline" 
            className="w-full"
            size="lg"
            onClick={() => setIsCharging(false)}
          >
            Stop Charging
          </Button>
        )}
      </div>
    </div>
  );
}