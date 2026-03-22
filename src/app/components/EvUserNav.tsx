import { useLocation, useNavigate } from 'react-router';
import { Home, Map, History, User } from 'lucide-react';

export function EvUserNav() {
  const location = useLocation();
  const navigate = useNavigate();

  const navItems = [
    { path: '/ev-user/home', icon: Home, label: 'Home' },
    { path: '/ev-user/map', icon: Map, label: 'Map' },
    { path: '/ev-user/history', icon: History, label: 'History' },
    { path: '/ev-user/profile', icon: User, label: 'Profile' },
  ];

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 z-50">
      <div className="max-w-lg mx-auto">
        <div className="grid grid-cols-4">
          {navItems.map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <button
                key={item.path}
                onClick={() => navigate(item.path)}
                className={`flex flex-col items-center justify-center py-3 transition-colors ${
                  isActive
                    ? 'text-[#00E676]'
                    : 'text-gray-600 hover:text-[#00E676]'
                }`}
              >
                <item.icon className="w-6 h-6 mb-1" />
                <span className="text-xs font-medium">{item.label}</span>
                {isActive && (
                  <div className="absolute bottom-0 left-0 right-0 h-1 bg-[#00E676]" />
                )}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
