import { Outlet } from 'react-router';
import { OwnerNav } from '../components/OwnerNav';

export default function OwnerLayout() {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-lg mx-auto bg-white min-h-screen">
        <Outlet />
        <OwnerNav />
      </div>
    </div>
  );
}
