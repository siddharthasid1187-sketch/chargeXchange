import { Calendar, Zap, DollarSign, MapPin, Clock } from 'lucide-react';
import { Card } from '../../components/ui/card';
import { Badge } from '../../components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../../components/ui/tabs';
import { useApp } from '../../context/AppContext';

export default function HistoryPage() {
  const { user, bookings, chargingSessions } = useApp();
  
  // Filter sessions and bookings for current user
  const mySessions = chargingSessions.filter(s => s.userId === user?.id);
  const myBookings = bookings.filter(b => b.userId === user?.id);
  
  const totalSessions = mySessions.length;
  const totalEnergy = mySessions.reduce((sum, s) => sum + s.energyConsumed, 0);
  const totalSpent = mySessions.reduce((sum, s) => sum + s.cost, 0);

  return (
    <div className="pb-20">
      {/* Header Stats */}
      <div className="bg-gradient-to-br from-[#0D1B2A] to-[#1B3A4B] text-white p-6">
        <h1 className="text-2xl font-bold mb-6">Charging History</h1>
        
        <div className="grid grid-cols-3 gap-4">
          <div className="text-center">
            <p className="text-3xl font-bold">{totalSessions}</p>
            <p className="text-xs text-gray-300 mt-1">Sessions</p>
          </div>
          <div className="text-center">
            <p className="text-3xl font-bold">{totalEnergy.toFixed(0)}</p>
            <p className="text-xs text-gray-300 mt-1">kWh Used</p>
          </div>
          <div className="text-center">
            <p className="text-3xl font-bold">₹{totalSpent.toFixed(0)}</p>
            <p className="text-xs text-gray-300 mt-1">Total Spent</p>
          </div>
        </div>
      </div>

      <div className="p-6">
        <Tabs defaultValue="sessions" className="w-full">
          <TabsList className="grid w-full grid-cols-2 mb-6">
            <TabsTrigger value="sessions">Past Sessions</TabsTrigger>
            <TabsTrigger value="bookings">Bookings</TabsTrigger>
          </TabsList>

          {/* Past Sessions */}
          <TabsContent value="sessions" className="space-y-4">
            {mySessions.map((session) => (
              <Card key={session.id} className="p-4">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h3 className="font-semibold text-[#0D1B2A] mb-1">
                      {session.chargerName}
                    </h3>
                    <div className="flex items-center gap-2 text-xs text-gray-600">
                      <Calendar className="w-3 h-3" />
                      <span>
                        {session.startTime.toLocaleDateString('en-US', {
                          month: 'short',
                          day: 'numeric',
                          year: 'numeric',
                        })}
                      </span>
                    </div>
                  </div>
                  <Badge className="bg-green-500 hover:bg-green-500">
                    Completed
                  </Badge>
                </div>

                <div className="grid grid-cols-3 gap-4 mb-3">
                  <div className="flex items-center gap-2">
                    <Zap className="w-4 h-4 text-[#00E676]" />
                    <div>
                      <p className="text-sm font-semibold text-[#0D1B2A]">
                        {session.energyConsumed} kWh
                      </p>
                      <p className="text-xs text-gray-600">Energy</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4 text-blue-500" />
                    <div>
                      <p className="text-sm font-semibold text-[#0D1B2A]">
                        {session.endTime && 
                          Math.round((session.endTime.getTime() - session.startTime.getTime()) / 1000 / 60)
                        } min
                      </p>
                      <p className="text-xs text-gray-600">Duration</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <DollarSign className="w-4 h-4 text-[#00E676]" />
                    <div>
                      <p className="text-sm font-semibold text-[#00E676]">
                        ₹{session.cost.toFixed(2)}
                      </p>
                      <p className="text-xs text-gray-600">Cost</p>
                    </div>
                  </div>
                </div>

                <div className="bg-gray-50 rounded-lg p-2 text-xs">
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600">
                      {session.startTime.toLocaleTimeString('en-US', {
                        hour: '2-digit',
                        minute: '2-digit',
                      })}
                      {' - '}
                      {session.endTime?.toLocaleTimeString('en-US', {
                        hour: '2-digit',
                        minute: '2-digit',
                      })}
                    </span>
                    <span className="font-mono text-gray-500">
                      #{session.id.slice(-6)}
                    </span>
                  </div>
                </div>
              </Card>
            ))}

            {mySessions.length === 0 && (
              <div className="text-center py-12">
                <Zap className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                <p className="text-gray-600">No charging sessions yet</p>
              </div>
            )}
          </TabsContent>

          {/* Bookings */}
          <TabsContent value="bookings" className="space-y-4">
            {myBookings.map((booking) => (
              <Card key={booking.id} className="p-4">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex-1">
                    <h3 className="font-semibold text-[#0D1B2A] mb-1">
                      Charger Booking
                    </h3>
                    <div className="flex items-center gap-2 text-xs text-gray-600">
                      <Calendar className="w-3 h-3" />
                      <span>
                        {booking.startTime.toLocaleDateString('en-US', {
                          month: 'short',
                          day: 'numeric',
                          year: 'numeric',
                        })}
                      </span>
                    </div>
                  </div>
                  <Badge 
                    className={
                      booking.status === 'confirmed' 
                        ? 'bg-[#00E676] text-[#0D1B2A] hover:bg-[#00E676]'
                        : booking.status === 'pending'
                        ? 'bg-yellow-500 hover:bg-yellow-500'
                        : booking.status === 'cancelled'
                        ? 'bg-red-500 hover:bg-red-500 text-white'
                        : 'bg-gray-500 hover:bg-gray-500'
                    }
                  >
                    {booking.status.charAt(0).toUpperCase() + booking.status.slice(1)}
                  </Badge>
                </div>

                <div className="bg-gray-50 rounded-lg p-3 mb-3">
                  <div className="flex items-center justify-between text-sm mb-2">
                    <span className="text-gray-600">Time Slot</span>
                    <span className="font-medium text-[#0D1B2A]">
                      {booking.startTime.toLocaleTimeString('en-US', {
                        hour: '2-digit',
                        minute: '2-digit',
                      })}
                      {' - '}
                      {booking.endTime.toLocaleTimeString('en-US', {
                        hour: '2-digit',
                        minute: '2-digit',
                      })}
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-600">Estimated Cost</span>
                    <span className="font-bold text-[#00E676]">
                      ₹{booking.estimatedCost.toFixed(2)}
                    </span>
                  </div>
                </div>

                {booking.status === 'confirmed' && (
                  <div className="bg-[#00E676] bg-opacity-10 border border-[#00E676] rounded-lg p-2 text-center">
                    <p className="text-xs text-green-800 font-semibold">
                      Your booking is confirmed!
                    </p>
                  </div>
                )}
                
                {booking.status === 'cancelled' && (
                  <div className="bg-red-50 border border-red-500 rounded-lg p-2 text-center">
                    <p className="text-xs text-red-800 font-semibold">
                      Booking was declined by owner
                    </p>
                  </div>
                )}
                
                {booking.status === 'pending' && (
                  <div className="bg-yellow-50 border border-yellow-500 rounded-lg p-2 text-center">
                    <p className="text-xs text-yellow-800 font-semibold">
                      Waiting for owner approval
                    </p>
                  </div>
                )}
              </Card>
            ))}

            {myBookings.length === 0 && (
              <div className="text-center py-12">
                <Calendar className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                <p className="text-gray-600">No upcoming bookings</p>
              </div>
            )}
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}