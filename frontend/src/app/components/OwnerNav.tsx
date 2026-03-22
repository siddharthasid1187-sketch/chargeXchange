import { useLocation, useNavigate } from 'react-router';
import { LayoutDashboard, BatteryCharging, Calendar, DollarSign, User } from 'lucide-react';

export function OwnerNav() {
  const location = useLocation();
  const navigate = useNavigate();

  const navItems = [
    { path: '/owner/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
    { path: '/owner/chargers', icon: BatteryCharging, label: 'Chargers' },
    { path: '/owner/requests', icon: Calendar, label: 'Requests' },
    { path: '/owner/earnings', icon: DollarSign, label: 'Earnings' },
    { path: '/owner/profile', icon: User, label: 'Profile' },
  ];

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 z-50">
      <div className="max-w-lg mx-auto">
        <div className="grid grid-cols-5">
          {navItems.map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <button
                key={item.path}
                onClick={() => navigate(item.path)}
                className={`flex flex-col items-center justify-center py-3 transition-colors ${
                  isActive
                    ? 'text-[#0D1B2A]'
                    : 'text-gray-600 hover:text-[#0D1B2A]'
                }`}
              >
                <item.icon className="w-6 h-6 mb-1" />
                <span className="text-xs font-medium">{item.label}</span>
                {isActive && (
                  <div className="absolute bottom-0 left-0 right-0 h-1 bg-[#0D1B2A]" />
                )}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}