import { Calendar, Clock, User, DollarSign, Check, X } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { Card } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Badge } from '../../components/ui/badge';
import { toast } from 'sonner';
import { BookingSlot } from '../../types';

export default function BookingRequestsPage() {
  const { user, bookings, chargers, updateBookingStatus } = useApp();

  // Filter bookings for chargers owned by current user
  const myChargerIds = chargers.filter(c => c.ownerId === user?.id).map(c => c.id);
  const myBookings = bookings.filter(b => myChargerIds.includes(b.chargerId));

  const handleApprove = (bookingId: string) => {
    updateBookingStatus(bookingId, 'confirmed');
    toast.success('Booking approved!', {
      description: 'The user has been notified',
    });
  };

  const handleReject = (bookingId: string) => {
    updateBookingStatus(bookingId, 'cancelled');
    toast.success('Booking rejected', {
      description: 'The time slot has been freed up',
    });
  };

  const pendingRequests = myBookings.filter(r => r.status === 'pending');
  const confirmedRequests = myBookings.filter(r => r.status === 'confirmed');

  return (
    <div className="pb-20">
      {/* Header */}
      <div className="bg-gradient-to-br from-[#0D1B2A] to-[#1B3A4B] text-white p-6">
        <h1 className="text-2xl font-bold mb-2">Booking Requests</h1>
        <p className="text-gray-300">Review and manage charging requests</p>

        <div className="grid grid-cols-2 gap-4 mt-6">
          <div className="text-center">
            <p className="text-2xl font-bold">{pendingRequests.length}</p>
            <p className="text-xs text-gray-300">Pending</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold">{confirmedRequests.length}</p>
            <p className="text-xs text-gray-300">Confirmed</p>
          </div>
        </div>
      </div>

      <div className="p-6 space-y-6">
        {/* Pending Requests */}
        {pendingRequests.length > 0 && (
          <div>
            <h2 className="font-semibold text-[#0D1B2A] mb-4">Pending Requests</h2>
            <div className="space-y-4">
              {pendingRequests.map((request) => (
                <Card key={request.id} className="p-4 border-2 border-yellow-200">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-start gap-3">
                      <div className="bg-yellow-500 bg-opacity-10 p-3 rounded-full">
                        <User className="w-6 h-6 text-yellow-600" />
                      </div>
                      <div>
                        <h3 className="font-bold text-[#0D1B2A] mb-1">{request.userName}</h3>
                        <p className="text-sm text-gray-600">Requested charging slot</p>
                      </div>
                    </div>
                    <Badge className="bg-yellow-500 hover:bg-yellow-500">Pending</Badge>
                  </div>

                  <div className="bg-gray-50 rounded-lg p-3 mb-4 space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span className="flex items-center gap-2 text-gray-600">
                        <Calendar className="w-4 h-4" />
                        Date
                      </span>
                      <span className="font-medium text-[#0D1B2A]">
                        {request.startTime.toLocaleDateString('en-US', {
                          weekday: 'short',
                          month: 'short',
                          day: 'numeric',
                        })}
                      </span>
                    </div>

                    <div className="flex items-center justify-between text-sm">
                      <span className="flex items-center gap-2 text-gray-600">
                        <Clock className="w-4 h-4" />
                        Time Slot
                      </span>
                      <span className="font-medium text-[#0D1B2A]">
                        {request.startTime.toLocaleTimeString('en-US', {
                          hour: '2-digit',
                          minute: '2-digit',
                        })}
                        {' - '}
                        {request.endTime.toLocaleTimeString('en-US', {
                          hour: '2-digit',
                          minute: '2-digit',
                        })}
                      </span>
                    </div>

                    <div className="flex items-center justify-between text-sm">
                      <span className="flex items-center gap-2 text-gray-600">
                        <DollarSign className="w-4 h-4" />
                        Estimated Earnings
                      </span>
                      <span className="font-bold text-[#00E676]">
                        ₹{request.estimatedCost.toFixed(2)}
                      </span>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <Button
                      variant="outline"
                      className="border-red-500 text-red-500 hover:bg-red-50"
                      onClick={() => handleReject(request.id)}
                    >
                      <X className="w-4 h-4 mr-2" />
                      Reject
                    </Button>
                    <Button
                      className="bg-[#00E676] hover:bg-[#00D16A] text-[#0D1B2A]"
                      onClick={() => handleApprove(request.id)}
                    >
                      <Check className="w-4 h-4 mr-2" />
                      Approve
                    </Button>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        )}

        {/* Confirmed Requests */}
        {confirmedRequests.length > 0 && (
          <div>
            <h2 className="font-semibold text-[#0D1B2A] mb-4">Confirmed Bookings</h2>
            <div className="space-y-3">
              {confirmedRequests.map((request) => (
                <Card key={request.id} className="p-4">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-start gap-3">
                      <div className="bg-[#00E676] bg-opacity-10 p-2 rounded-full">
                        <User className="w-5 h-5 text-[#00E676]" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-[#0D1B2A]">{request.userName}</h3>
                        <p className="text-xs text-gray-600">
                          {request.startTime.toLocaleDateString('en-US', {
                            month: 'short',
                            day: 'numeric',
                          })}{' '}
                          at{' '}
                          {request.startTime.toLocaleTimeString('en-US', {
                            hour: '2-digit',
                            minute: '2-digit',
                          })}
                        </p>
                      </div>
                    </div>
                    <Badge className="bg-[#00E676] text-[#0D1B2A] hover:bg-[#00E676]">
                      Confirmed
                    </Badge>
                  </div>

                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-600">Expected Earnings</span>
                    <span className="font-bold text-[#00E676]">
                      ₹{request.estimatedCost.toFixed(2)}
                    </span>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        )}

        {/* Empty State */}
        {myBookings.length === 0 && (
          <div className="text-center py-12">
            <Calendar className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <p className="text-gray-600 mb-2">No booking requests</p>
            <p className="text-sm text-gray-500">
              You'll see booking requests from EV users here
            </p>
          </div>
        )}

        {pendingRequests.length === 0 && confirmedRequests.length === 0 && myBookings.length > 0 && (
          <div className="text-center py-12">
            <Calendar className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <p className="text-gray-600">All requests have been processed</p>
          </div>
        )}
      </div>
    </div>
  );
}