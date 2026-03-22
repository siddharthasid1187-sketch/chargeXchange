import { Outlet } from 'react-router';
import { EvUserNav } from '../components/EvUserNav';

export default function EvUserLayout() {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-lg mx-auto bg-white min-h-screen">
        <Outlet />
        <EvUserNav />
      </div>
    </div>
  );
}
