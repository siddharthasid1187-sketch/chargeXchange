import { useNavigate } from 'react-router';
import { User, Mail, Car, Wallet, ChevronRight, LogOut, Bell, Shield, HelpCircle } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { Card } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Avatar, AvatarFallback } from '../components/ui/avatar';
import { Separator } from '../components/ui/separator';

export default function ProfilePage() {
  const navigate = useNavigate();
  const { user, userRole, setUser, setUserRole } = useApp();

  const handleLogout = () => {
    setUser(null);
    setUserRole(null);
    navigate('/');
  };

  const menuItems = [
    { icon: Bell, label: 'Notifications', badge: '3' },
    { icon: Shield, label: 'Privacy & Security' },
    { icon: HelpCircle, label: 'Help & Support' },
  ];

  return (
    <div className="pb-20">
      {/* Header */}
      <div className="bg-gradient-to-br from-[#0D1B2A] to-[#1B3A4B] text-white p-6 rounded-b-3xl">
        <h1 className="text-2xl font-bold mb-6">Profile</h1>

        {/* User Info Card */}
        <Card className="bg-white bg-opacity-10 border-white border-opacity-20 p-4">
          <div className="flex items-center gap-4">
            <Avatar className="w-16 h-16 bg-[#00E676]">
              <AvatarFallback className="text-[#0D1B2A] text-xl font-bold">
                {user?.name.split(' ').map(n => n[0]).join('')}
              </AvatarFallback>
            </Avatar>
            <div className="flex-1">
              <h2 className="text-xl font-bold">{user?.name}</h2>
              <p className="text-sm text-gray-300">{user?.email}</p>
              <div className="mt-2">
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-[#00E676] text-[#0D1B2A]">
                  {userRole === 'ev-user' ? 'EV User' : 'Charger Owner'}
                </span>
              </div>
            </div>
          </div>
        </Card>
      </div>

      <div className="p-6 space-y-6">
        {/* Account Details */}
        <div>
          <h3 className="font-semibold text-[#0D1B2A] mb-3">Account Details</h3>
          <Card className="divide-y">
            <div className="p-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-gray-400" />
                <div>
                  <p className="text-sm font-medium text-[#0D1B2A]">Email</p>
                  <p className="text-xs text-gray-600">{user?.email}</p>
                </div>
              </div>
            </div>

            {userRole === 'ev-user' && user?.evModel && (
              <div className="p-4 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Car className="w-5 h-5 text-gray-400" />
                  <div>
                    <p className="text-sm font-medium text-[#0D1B2A]">EV Model</p>
                    <p className="text-xs text-gray-600">{user.evModel}</p>
                  </div>
                </div>
              </div>
            )}

            <div className="p-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Wallet className="w-5 h-5 text-gray-400" />
                <div>
                  <p className="text-sm font-medium text-[#0D1B2A]">Wallet Address</p>
                  <p className="text-xs text-gray-600 font-mono">
                    {user?.walletAddress.slice(0, 10)}...{user?.walletAddress.slice(-8)}
                  </p>
                </div>
              </div>
              <ChevronRight className="w-5 h-5 text-gray-400" />
            </div>
          </Card>
        </div>

        {/* Statistics */}
        {userRole === 'ev-user' && (
          <div>
            <h3 className="font-semibold text-[#0D1B2A] mb-3">Statistics</h3>
            <div className="grid grid-cols-2 gap-4">
              <Card className="p-4 text-center">
                <p className="text-3xl font-bold text-[#0D1B2A]">3</p>
                <p className="text-xs text-gray-600 mt-1">Charging Sessions</p>
              </Card>
              <Card className="p-4 text-center">
                <p className="text-3xl font-bold text-[#00E676]">136.5</p>
                <p className="text-xs text-gray-600 mt-1">Total kWh</p>
              </Card>
              <Card className="p-4 text-center">
                <p className="text-3xl font-bold text-[#0D1B2A]">₹2589</p>
                <p className="text-xs text-gray-600 mt-1">Total Spent</p>
              </Card>
              <Card className="p-4 text-center">
                <p className="text-3xl font-bold text-[#00E676]">87</p>
                <p className="text-xs text-gray-600 mt-1">Minutes Saved</p>
              </Card>
            </div>
          </div>
        )}

        {userRole === 'charger-owner' && (
          <div>
            <h3 className="font-semibold text-[#0D1B2A] mb-3">Statistics</h3>
            <div className="grid grid-cols-2 gap-4">
              <Card className="p-4 text-center">
                <p className="text-3xl font-bold text-[#0D1B2A]">2</p>
                <p className="text-xs text-gray-600 mt-1">Active Chargers</p>
              </Card>
              <Card className="p-4 text-center">
                <p className="text-3xl font-bold text-[#00E676]">₹145280</p>
                <p className="text-xs text-gray-600 mt-1">Total Earned</p>
              </Card>
              <Card className="p-4 text-center">
                <p className="text-3xl font-bold text-[#0D1B2A]">8,524</p>
                <p className="text-xs text-gray-600 mt-1">kWh Supplied</p>
              </Card>
              <Card className="p-4 text-center">
                <p className="text-3xl font-bold text-[#00E676]">156</p>
                <p className="text-xs text-gray-600 mt-1">Total Sessions</p>
              </Card>
            </div>
          </div>
        )}

        {/* Settings */}
        <div>
          <h3 className="font-semibold text-[#0D1B2A] mb-3">Settings</h3>
          <Card className="divide-y">
            {menuItems.map((item, index) => (
              <button
                key={index}
                className="w-full p-4 flex items-center justify-between hover:bg-gray-50 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <item.icon className="w-5 h-5 text-gray-400" />
                  <span className="text-sm font-medium text-[#0D1B2A]">{item.label}</span>
                </div>
                <div className="flex items-center gap-2">
                  {item.badge && (
                    <span className="bg-red-500 text-white text-xs px-2 py-0.5 rounded-full">
                      {item.badge}
                    </span>
                  )}
                  <ChevronRight className="w-5 h-5 text-gray-400" />
                </div>
              </button>
            ))}
          </Card>
        </div>

        <Separator />

        {/* Logout */}
        <Button
          variant="outline"
          className="w-full border-red-500 text-red-500 hover:bg-red-50"
          size="lg"
          onClick={handleLogout}
        >
          <LogOut className="w-5 h-5 mr-2" />
          Logout
        </Button>

        <div className="text-center text-xs text-gray-500">
          <p>ChargeXchange v1.0.0</p>
          <p className="mt-1">Powered by Blockchain & IoT</p>
        </div>
      </div>
    </div>
  );
}