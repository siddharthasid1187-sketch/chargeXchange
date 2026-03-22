import { useEffect } from 'react';
import { useNavigate } from 'react-router';
import { Battery, Zap } from 'lucide-react';

export default function SplashScreen() {
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setTimeout(() => {
      navigate('/role-selection');
    }, 2500);

    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0D1B2A] via-[#1B3A4B] to-[#0D1B2A] flex items-center justify-center">
      <div className="text-center animate-fade-in">
        <div className="relative inline-block mb-8">
          {/* Logo Icon */}
          <div className="relative">
            <div className="absolute inset-0 bg-[#00E676] opacity-20 blur-3xl rounded-full animate-pulse"></div>
            <div className="relative bg-[#00E676] p-6 rounded-full">
              <Battery className="w-16 h-16 text-[#0D1B2A]" />
              <Zap className="w-8 h-8 text-[#0D1B2A] absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2" />
            </div>
          </div>
        </div>

        <h1 className="text-5xl font-bold text-white mb-4">
          Charge<span className="text-[#00E676]">Xchange</span>
        </h1>
        
        <p className="text-xl text-gray-300 max-w-md mx-auto">
          Decentralized EV Charging Network
        </p>

        <div className="mt-8 flex items-center justify-center gap-2">
          <div className="w-2 h-2 bg-[#00E676] rounded-full animate-bounce"></div>
          <div className="w-2 h-2 bg-[#00E676] rounded-full animate-bounce [animation-delay:0.2s]"></div>
          <div className="w-2 h-2 bg-[#00E676] rounded-full animate-bounce [animation-delay:0.4s]"></div>
        </div>
      </div>
    </div>
  );
}
