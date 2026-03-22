import { createBrowserRouter, Outlet } from 'react-router';
import { AppProvider } from './context/AppContext';

// Public pages
import SplashScreen from './pages/SplashScreen';
import RoleSelection from './pages/RoleSelection';
import AuthPage from './pages/AuthPage';

// EV User pages
import EvUserLayout from './layouts/EvUserLayout';
import HomePage from './pages/ev-user/HomePage';
import MapPage from './pages/ev-user/MapPage';
import ChargerDetailsPage from './pages/ev-user/ChargerDetailsPage';
import BookingPage from './pages/ev-user/BookingPage';
import ChargingStatusPage from './pages/ev-user/ChargingStatusPage';
import PaymentPage from './pages/ev-user/PaymentPage';
import HistoryPage from './pages/ev-user/HistoryPage';

// Charger Owner pages
import OwnerLayout from './layouts/OwnerLayout';
import OwnerDashboard from './pages/owner/OwnerDashboard';
import MyChargersPage from './pages/owner/MyChargersPage';
import RegisterChargerPage from './pages/owner/RegisterChargerPage';
import BookingRequestsPage from './pages/owner/BookingRequestsPage';
import EarningsPage from './pages/owner/EarningsPage';

// Shared pages
import ProfilePage from './pages/ProfilePage';

// Root wrapper component that provides context
function RootLayout() {
  return (
    <AppProvider>
      <Outlet />
    </AppProvider>
  );
}

export const router = createBrowserRouter([
  {
    element: <RootLayout />,
    children: [
      {
        path: '/',
        Component: SplashScreen,
      },
      {
        path: '/role-selection',
        Component: RoleSelection,
      },
      {
        path: '/auth/:role',
        Component: AuthPage,
      },
      {
        path: '/ev-user',
        Component: EvUserLayout,
        children: [
          {
            path: 'home',
            Component: HomePage,
          },
          {
            path: 'map',
            Component: MapPage,
          },
          {
            path: 'charger/:chargerId',
            Component: ChargerDetailsPage,
          },
          {
            path: 'book/:chargerId',
            Component: BookingPage,
          },
          {
            path: 'charging-status',
            Component: ChargingStatusPage,
          },
          {
            path: 'payment',
            Component: PaymentPage,
          },
          {
            path: 'history',
            Component: HistoryPage,
          },
          {
            path: 'profile',
            Component: ProfilePage,
          },
        ],
      },
      {
        path: '/owner',
        Component: OwnerLayout,
        children: [
          {
            path: 'dashboard',
            Component: OwnerDashboard,
          },
          {
            path: 'chargers',
            Component: MyChargersPage,
          },
          {
            path: 'register-charger',
            Component: RegisterChargerPage,
          },
          {
            path: 'requests',
            Component: BookingRequestsPage,
          },
          {
            path: 'earnings',
            Component: EarningsPage,
          },
          {
            path: 'profile',
            Component: ProfilePage,
          },
        ],
      },
    ],
  },
]);