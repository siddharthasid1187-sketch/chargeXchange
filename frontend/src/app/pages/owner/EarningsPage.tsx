import { DollarSign, TrendingUp, Calendar, Wallet, ArrowUpRight } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { Card } from '../../components/ui/card';
import { Badge } from '../../components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../../components/ui/tabs';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

export default function EarningsPage() {
  const { user, transactions, chargers } = useApp();
  
  // Filter transactions for current owner
  const myTransactions = transactions.filter(t => t.toUserId === user?.id);
  
  const totalEarnings = myTransactions.reduce((sum, t) => sum + t.amount, 0);
  
  // Calculate per-charger earnings
  const myChargers = chargers.filter(c => c.ownerId === user?.id);
  const chargerDistribution = myChargers.map(charger => {
    const chargerTransactions = myTransactions.filter(t => {
      // This would need to be linked to sessions in a real app
      return true;
    });
    const earnings = chargerTransactions.length > 0 
      ? chargerTransactions.reduce((sum, t) => sum + t.amount, 0) / myChargers.length
      : 0;
    
    return {
      name: charger.name,
      value: earnings,
      color: charger.status === 'available' ? '#00E676' : '#0D1B2A',
    };
  });

  const monthlyData = [
    { id: 'jan', month: 'Jan', earnings: 0 },
    { id: 'feb', month: 'Feb', earnings: 0 },
    { id: 'mar', month: 'Mar', earnings: totalEarnings },
  ];

  const weeklyData = [
    { id: 'mon', date: 'Mon', earnings: 0 },
    { id: 'tue', date: 'Tue', earnings: 0 },
    { id: 'wed', date: 'Wed', earnings: 0 },
    { id: 'thu', date: 'Thu', earnings: 0 },
    { id: 'fri', date: 'Fri', earnings: 0 },
    { id: 'sat', date: 'Sat', earnings: 0 },
    { id: 'sun', date: 'Sun', earnings: totalEarnings },
  ];

  return (
    <div className="pb-20">
      {/* Header */}
      <div className="bg-gradient-to-br from-[#0D1B2A] to-[#1B3A4B] text-white p-6">
        <h1 className="text-2xl font-bold mb-2">Earnings</h1>
        <p className="text-gray-300">Track your revenue and transactions</p>
      </div>

      <div className="p-6 space-y-6">
        {/* Total Earnings Card */}
        <Card className="p-6 bg-gradient-to-br from-[#00E676] to-[#00D16A] text-[#0D1B2A]">
          <div className="flex items-center justify-between mb-4">
            <div>
              <p className="text-sm opacity-80 mb-1">Total Earnings</p>
              <p className="text-5xl font-bold">₹{totalEarnings.toFixed(2)}</p>
            </div>
            <div className="bg-[#0D1B2A] bg-opacity-10 p-4 rounded-full">
              <DollarSign className="w-10 h-10" />
            </div>
          </div>

          <div className="flex items-center gap-2 text-sm">
            <ArrowUpRight className="w-4 h-4" />
            <span className="font-semibold">+12.5% from last month</span>
          </div>
        </Card>

        {/* Earnings Breakdown */}
        <div className="grid grid-cols-2 gap-4">
          <Card className="p-4">
            <Calendar className="w-6 h-6 text-blue-500 mb-2" />
            <p className="text-2xl font-bold text-[#0D1B2A]">
              ₹{0.00.toFixed(2)}
            </p>
            <p className="text-xs text-gray-600">Today</p>
          </Card>

          <Card className="p-4">
            <TrendingUp className="w-6 h-6 text-purple-500 mb-2" />
            <p className="text-2xl font-bold text-[#0D1B2A]">
              ₹{0.00.toFixed(2)}
            </p>
            <p className="text-xs text-gray-600">This Week</p>
          </Card>

          <Card className="p-4">
            <DollarSign className="w-6 h-6 text-[#00E676] mb-2" />
            <p className="text-2xl font-bold text-[#0D1B2A]">
              ₹{0.00.toFixed(2)}
            </p>
            <p className="text-xs text-gray-600">This Month</p>
          </Card>

          <Card className="p-4">
            <Wallet className="w-6 h-6 text-orange-500 mb-2" />
            <p className="text-2xl font-bold text-[#0D1B2A]">
              {0.00.toFixed(0)}
            </p>
            <p className="text-xs text-gray-600">kWh Supplied</p>
          </Card>
        </div>

        {/* Charts */}
        <Tabs defaultValue="monthly" className="w-full">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="monthly">Monthly</TabsTrigger>
            <TabsTrigger value="weekly">Weekly</TabsTrigger>
            <TabsTrigger value="distribution">Distribution</TabsTrigger>
          </TabsList>

          <TabsContent value="monthly" className="mt-4">
            <Card className="p-4">
              <h3 className="font-semibold text-[#0D1B2A] mb-4">Monthly Earnings Trend</h3>
              <ResponsiveContainer width="100%" height={250}>
                <BarChart data={monthlyData}>
                  <XAxis dataKey="month" tick={{ fontSize: 12 }} stroke="#9CA3AF" />
                  <YAxis tick={{ fontSize: 12 }} stroke="#9CA3AF" />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#fff',
                      border: '1px solid #E5E7EB',
                      borderRadius: '8px',
                    }}
                  />
                  <Bar key="monthly-earnings-bar" dataKey="earnings" fill="#00E676" radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </Card>
          </TabsContent>

          <TabsContent value="weekly" className="mt-4">
            <Card className="p-4">
              <h3 className="font-semibold text-[#0D1B2A] mb-4">Weekly Earnings</h3>
              <ResponsiveContainer width="100%" height={250}>
                <LineChart data={weeklyData}>
                  <XAxis dataKey="date" tick={{ fontSize: 12 }} stroke="#9CA3AF" />
                  <YAxis tick={{ fontSize: 12 }} stroke="#9CA3AF" />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#fff',
                      border: '1px solid #E5E7EB',
                      borderRadius: '8px',
                    }}
                  />
                  <Line
                    key="weekly-earnings-line"
                    type="monotone"
                    dataKey="earnings"
                    stroke="#00E676"
                    strokeWidth={3}
                    dot={{ fill: '#00E676', r: 5 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </Card>
          </TabsContent>

          <TabsContent value="distribution" className="mt-4">
            <Card className="p-4">
              <h3 className="font-semibold text-[#0D1B2A] mb-4">Earnings by Charger</h3>
              <ResponsiveContainer width="100%" height={250}>
                <PieChart>
                  <Pie
                    data={chargerDistribution}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {chargerDistribution.map((entry, index) => (
                      <Cell key={`cell-${entry.name}-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </Card>
          </TabsContent>
        </Tabs>

        {/* Recent Transactions */}
        <div>
          <h2 className="font-semibold text-[#0D1B2A] mb-4">Recent Transactions</h2>
          <div className="space-y-3">
            {myTransactions.map((tx) => (
              <Card key={tx.id} className="p-4">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-3">
                    <div className="bg-[#00E676] bg-opacity-10 p-2 rounded-full">
                      <DollarSign className="w-5 h-5 text-[#00E676]" />
                    </div>
                    <div>
                      <p className="font-semibold text-[#0D1B2A]">
                        +₹{tx.amount.toFixed(2)}
                      </p>
                      <p className="text-xs text-gray-600">
                        {tx.timestamp.toLocaleDateString('en-US', {
                          month: 'short',
                          day: 'numeric',
                          hour: '2-digit',
                          minute: '2-digit',
                        })}
                      </p>
                    </div>
                  </div>
                  <Badge className="bg-green-500 hover:bg-green-500">
                    {tx.status}
                  </Badge>
                </div>

                <div className="bg-gray-50 rounded-lg p-2 mt-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-gray-600">Transaction Hash</span>
                    <span className="font-mono text-gray-800 truncate max-w-[150px]">
                      {tx.transactionHash.slice(0, 10)}...{tx.transactionHash.slice(-8)}
                    </span>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>

        {/* Wallet Info */}
        <Card className="p-4 bg-[#0D1B2A] text-white">
          <div className="flex items-center gap-3 mb-3">
            <Wallet className="w-6 h-6 text-[#00E676]" />
            <div>
              <p className="text-sm text-gray-300">Wallet Balance</p>
              <p className="text-2xl font-bold">₹{totalEarnings.toFixed(2)}</p>
            </div>
          </div>

          <div className="bg-white bg-opacity-10 rounded-lg p-3">
            <p className="text-xs text-gray-300 mb-1">Wallet Address</p>
            <p className="font-mono text-sm">0x8ba1f109551bD432803012645Ac136ddd64DBA72</p>
          </div>
        </Card>
      </div>
    </div>
  );
}