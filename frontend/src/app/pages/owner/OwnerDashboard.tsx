import { useNavigate } from 'react-router';
import { TrendingUp, Zap, Users, BatteryCharging, DollarSign } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { Card } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Progress } from '../../components/ui/progress';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';

export default function OwnerDashboard() {
  const navigate = useNavigate();
  const { user, chargers, bookings, chargingSessions, transactions } = useApp();
  
  // Filter data for current owner
  const myChargers = chargers.filter(c => c.ownerId === user?.id);
  const activeChargers = myChargers.filter(c => c.status === 'available').length;
  const occupiedChargers = myChargers.filter(c => c.status === 'occupied').length;
  
  // Calculate earnings from transactions
  const myEarnings = transactions
    .filter(t => t.toUserId === user?.id)
    .reduce((sum, t) => sum + t.amount, 0);
  
  // Calculate total energy supplied from sessions
  const totalEnergy = chargingSessions
    .filter(s => {
      const charger = chargers.find(c => c.id === s.chargerId);
      return charger?.ownerId === user?.id;
    })
    .reduce((sum, s) => sum + s.energyConsumed, 0);

  // Mock data for charts (will be calculated from real data)
  const earningsData = [
    { id: 'mon', date: 'Mon', earnings: 0 },
    { id: 'tue', date: 'Tue', earnings: 0 },
    { id: 'wed', date: 'Wed', earnings: 0 },
    { id: 'thu', date: 'Thu', earnings: 0 },
    { id: 'fri', date: 'Fri', earnings: 0 },
    { id: 'sat', date: 'Sat', earnings: 0 },
    { id: 'sun', date: 'Sun', earnings: myEarnings },
  ];

  const usageData = [
    { id: 'h0', hour: '00:00', usage: 0 },
    { id: 'h4', hour: '04:00', usage: 0 },
    { id: 'h8', hour: '08:00', usage: 0 },
    { id: 'h12', hour: '12:00', usage: 0 },
    { id: 'h16', hour: '16:00', usage: occupiedChargers },
    { id: 'h20', hour: '20:00', usage: 0 },
    { id: 'h24', hour: '23:59', usage: 0 },
  ];

  return (
    <div className="pb-20">
      {/* Header */}
      <div className="bg-gradient-to-br from-[#0D1B2A] to-[#1B3A4B] text-white p-6 rounded-b-3xl">
        <h1 className="text-2xl font-bold mb-2">Owner Dashboard</h1>
        <p className="text-gray-300">Monitor your chargers and earnings</p>
      </div>

      <div className="p-6 space-y-6">
        {/* Earnings Overview */}
        <Card className="p-6 bg-gradient-to-br from-[#00E676] to-[#00D16A] text-[#0D1B2A]">
          <div className="flex items-center justify-between mb-4">
            <div>
              <p className="text-sm opacity-80 mb-1">Total Earnings</p>
              <p className="text-4xl font-bold">₹{myEarnings.toFixed(2)}</p>
            </div>
            <div className="bg-[#0D1B2A] bg-opacity-10 p-3 rounded-full">
              <DollarSign className="w-8 h-8" />
            </div>
          </div>

          <div className="grid grid-cols-3 gap-4">
            <div>
              <p className="text-xs opacity-70 mb-1">Today</p>
              <p className="text-lg font-bold">₹{0.00.toFixed(2)}</p>
            </div>
            <div>
              <p className="text-xs opacity-70 mb-1">This Week</p>
              <p className="text-lg font-bold">₹{0.00.toFixed(2)}</p>
            </div>
            <div>
              <p className="text-xs opacity-70 mb-1">This Month</p>
              <p className="text-lg font-bold">₹{0.00.toFixed(2)}</p>
            </div>
          </div>
        </Card>

        {/* Quick Stats */}
        <div className="grid grid-cols-2 gap-4">
          <Card className="p-4">
            <div className="flex items-center gap-3 mb-3">
              <div className="bg-[#00E676] bg-opacity-10 p-3 rounded-full">
                <BatteryCharging className="w-6 h-6 text-[#00E676]" />
              </div>
              <div>
                <p className="text-2xl font-bold text-[#0D1B2A]">{activeChargers}</p>
                <p className="text-xs text-gray-600">Active Chargers</p>
              </div>
            </div>
            <Progress value={(activeChargers / myChargers.length) * 100} className="h-2" />
          </Card>

          <Card className="p-4">
            <div className="flex items-center gap-3 mb-3">
              <div className="bg-blue-500 bg-opacity-10 p-3 rounded-full">
                <Users className="w-6 h-6 text-blue-500" />
              </div>
              <div>
                <p className="text-2xl font-bold text-[#0D1B2A]">{occupiedChargers}</p>
                <p className="text-xs text-gray-600">Current Sessions</p>
              </div>
            </div>
            <Progress value={50} className="h-2" />
          </Card>

          <Card className="p-4">
            <div className="flex items-center gap-3">
              <div className="bg-purple-500 bg-opacity-10 p-3 rounded-full">
                <Zap className="w-6 h-6 text-purple-500" />
              </div>
              <div>
                <p className="text-2xl font-bold text-[#0D1B2A]">{totalEnergy.toFixed(0)}</p>
                <p className="text-xs text-gray-600">kWh Supplied</p>
              </div>
            </div>
          </Card>

          <Card className="p-4">
            <div className="flex items-center gap-3">
              <div className="bg-orange-500 bg-opacity-10 p-3 rounded-full">
                <TrendingUp className="w-6 h-6 text-orange-500" />
              </div>
              <div>
                <p className="text-2xl font-bold text-[#0D1B2A]">+12.5%</p>
                <p className="text-xs text-gray-600">Growth</p>
              </div>
            </div>
          </Card>
        </div>

        {/* Earnings Chart */}
        <Card className="p-4">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-semibold text-[#0D1B2A]">Weekly Earnings</h2>
            <Button variant="ghost" size="sm">View All</Button>
          </div>
          
          <ResponsiveContainer width="100%" height={200}>
            <LineChart data={earningsData}>
              <XAxis 
                dataKey="date" 
                tick={{ fontSize: 12 }}
                stroke="#9CA3AF"
              />
              <YAxis 
                tick={{ fontSize: 12 }}
                stroke="#9CA3AF"
              />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: '#fff',
                  border: '1px solid #E5E7EB',
                  borderRadius: '8px',
                }}
              />
              <Line 
                key="earnings-line"
                type="monotone" 
                dataKey="earnings" 
                stroke="#00E676" 
                strokeWidth={3}
                dot={{ fill: '#00E676', r: 4 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </Card>

        {/* Usage Pattern */}
        <Card className="p-4">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-semibold text-[#0D1B2A]">Daily Usage Pattern</h2>
          </div>
          
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={usageData}>
              <XAxis 
                dataKey="hour" 
                tick={{ fontSize: 12 }}
                stroke="#9CA3AF"
              />
              <YAxis 
                tick={{ fontSize: 12 }}
                stroke="#9CA3AF"
              />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: '#fff',
                  border: '1px solid #E5E7EB',
                  borderRadius: '8px',
                }}
              />
              <Bar 
                key="usage-bar"
                dataKey="usage" 
                fill="#0D1B2A"
                radius={[8, 8, 0, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        </Card>

        {/* My Chargers */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-semibold text-[#0D1B2A]">My Chargers</h2>
            <Button 
              variant="ghost" 
              size="sm"
              onClick={() => navigate('/owner/chargers')}
            >
              View All
            </Button>
          </div>

          <div className="space-y-3">
            {myChargers.map((charger) => (
              <Card 
                key={charger.id} 
                className="p-4 cursor-pointer hover:shadow-md transition-shadow"
                onClick={() => navigate('/owner/chargers')}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3 flex-1">
                    <div className={`p-2 rounded-full ${
                      charger.status === 'available' 
                        ? 'bg-[#00E676] bg-opacity-10'
                        : charger.status === 'occupied'
                        ? 'bg-red-500 bg-opacity-10'
                        : 'bg-yellow-500 bg-opacity-10'
                    }`}>
                      <BatteryCharging className={`w-5 h-5 ${
                        charger.status === 'available' 
                          ? 'text-[#00E676]'
                          : charger.status === 'occupied'
                          ? 'text-red-500'
                          : 'text-yellow-500'
                      }`} />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold text-[#0D1B2A]">{charger.name}</h3>
                      <p className="text-xs text-gray-600">{charger.chargerType} • {charger.powerOutput} kW</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-[#00E676] text-sm">₹{charger.pricePerKwh}/kWh</p>
                    <p className="text-xs text-gray-600 capitalize">{charger.status}</p>
                  </div>
                </div>
              </Card>
            ))}
          </div>

          <Button 
            className="w-full mt-4 bg-[#0D1B2A] hover:bg-[#1B3A4B]"
            onClick={() => navigate('/owner/register-charger')}
          >
            + Add New Charger
          </Button>
        </div>
      </div>
    </div>
  );
}