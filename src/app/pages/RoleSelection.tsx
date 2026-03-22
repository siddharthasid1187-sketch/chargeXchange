import { useNavigate } from 'react-router';
import { Car, BatteryCharging } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { Button } from '../components/ui/button';
import { Card } from '../components/ui/card';

export default function RoleSelection() {
  const navigate = useNavigate();
  const { setUserRole } = useApp();

  const handleRoleSelect = (role: 'ev-user' | 'charger-owner') => {
    setUserRole(role);
    navigate(`/auth/${role}`);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 p-4">
      <div className="max-w-4xl mx-auto pt-20">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-[#0D1B2A] mb-4">
            Welcome to Charge<span className="text-[#00E676]">Xchange</span>
          </h1>
          <p className="text-lg text-gray-600">
            Select your role to continue
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {/* EV User Card */}
          <Card 
            className="p-8 hover:shadow-xl transition-shadow cursor-pointer border-2 hover:border-[#00E676]"
            onClick={() => handleRoleSelect('ev-user')}
          >
            <div className="text-center">
              <div className="bg-[#00E676] bg-opacity-10 p-6 rounded-full w-24 h-24 mx-auto mb-6 flex items-center justify-center">
                <Car className="w-12 h-12 text-[#00E676]" />
              </div>
              
              <h2 className="text-2xl font-bold text-[#0D1B2A] mb-4">
                EV User
              </h2>
              
              <p className="text-gray-600 mb-6">
                Find and book charging stations near you
              </p>
              
              <ul className="text-left text-sm text-gray-600 mb-6 space-y-2">
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-[#00E676] rounded-full"></span>
                  Find nearby chargers
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-[#00E676] rounded-full"></span>
                  Reserve charging slots
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-[#00E676] rounded-full"></span>
                  Secure blockchain payments
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-[#00E676] rounded-full"></span>
                  Track charging history
                </li>
              </ul>
              
              <Button 
                className="w-full bg-[#00E676] hover:bg-[#00D16A] text-[#0D1B2A]"
                onClick={() => handleRoleSelect('ev-user')}
              >
                Continue as EV User
              </Button>
            </div>
          </Card>

          {/* Charger Owner Card */}
          <Card 
            className="p-8 hover:shadow-xl transition-shadow cursor-pointer border-2 hover:border-[#0D1B2A]"
            onClick={() => handleRoleSelect('charger-owner')}
          >
            <div className="text-center">
              <div className="bg-[#0D1B2A] bg-opacity-10 p-6 rounded-full w-24 h-24 mx-auto mb-6 flex items-center justify-center">
                <BatteryCharging className="w-12 h-12 text-[#0D1B2A]" />
              </div>
              
              <h2 className="text-2xl font-bold text-[#0D1B2A] mb-4">
                Charger Owner
              </h2>
              
              <p className="text-gray-600 mb-6">
                Rent your charger and earn revenue
              </p>
              
              <ul className="text-left text-sm text-gray-600 mb-6 space-y-2">
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-[#0D1B2A] rounded-full"></span>
                  Register your chargers
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-[#0D1B2A] rounded-full"></span>
                  Set availability & pricing
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-[#0D1B2A] rounded-full"></span>
                  Accept booking requests
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-[#0D1B2A] rounded-full"></span>
                  Earn passive income
                </li>
              </ul>
              
              <Button 
                className="w-full bg-[#0D1B2A] hover:bg-[#1B3A4B] text-white"
                onClick={() => handleRoleSelect('charger-owner')}
              >
                Continue as Charger Owner
              </Button>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}