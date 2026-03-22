import { createContext, useContext, useState, ReactNode } from 'react';
import { User, UserRole, Charger, ChargingSession, BookingSlot, Transaction } from '../types';

interface AppContextType {
  // Authentication
  user: User | null;
  setUser: (user: User | null) => void;
  userRole: UserRole | null;
  setUserRole: (role: UserRole | null) => void;
  users: User[];
  addUser: (user: User) => Promise<boolean>;
  loginUser: (email: string, password: string, role: UserRole) => Promise<User | null>;
  
  // Chargers
  chargers: Charger[];
  addCharger: (charger: Charger) => void;
  updateCharger: (chargerId: string, updates: Partial<Charger>) => void;
  
  // Sessions
  activeSession: ChargingSession | null;
  setActiveSession: (session: ChargingSession | null) => void;
  chargingSessions: ChargingSession[];
  addChargingSession: (session: ChargingSession) => void;
  
  // Bookings
  selectedCharger: Charger | null;
  setSelectedCharger: (charger: Charger | null) => void;
  bookings: BookingSlot[];
  addBooking: (booking: BookingSlot) => void;
  updateBookingStatus: (bookingId: string, status: BookingSlot['status']) => void;
  
  // Transactions
  transactions: Transaction[];
  addTransaction: (transaction: Transaction) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

// Storage helpers
const STORAGE_KEYS = {
  USERS: 'chargexchange_users',
  CHARGERS: 'chargexchange_chargers',
  SESSIONS: 'chargexchange_sessions',
  BOOKINGS: 'chargexchange_bookings',
  TRANSACTIONS: 'chargexchange_transactions',
};

export function AppProvider({ children }: { children: ReactNode }) {
  // Initialize from localStorage or empty arrays
  const [users, setUsers] = useState<User[]>(() => {
    const stored = localStorage.getItem(STORAGE_KEYS.USERS);
    return stored ? JSON.parse(stored) : [];
  });
  
  const [user, setUser] = useState<User | null>(null);
  const [userRole, setUserRole] = useState<UserRole | null>(null);
  
  const [chargers, setChargers] = useState<Charger[]>(() => {
    const stored = localStorage.getItem(STORAGE_KEYS.CHARGERS);
    return stored ? JSON.parse(stored) : [];
  });
  
  const [chargingSessions, setChargingSessions] = useState<ChargingSession[]>(() => {
    const stored = localStorage.getItem(STORAGE_KEYS.SESSIONS);
    if (stored) {
      const parsed = JSON.parse(stored);
      // Convert date strings back to Date objects
      return parsed.map((session: any) => ({
        ...session,
        startTime: new Date(session.startTime),
        endTime: session.endTime ? new Date(session.endTime) : null,
      }));
    }
    return [];
  });
  
  const [activeSession, setActiveSession] = useState<ChargingSession | null>(null);
  const [selectedCharger, setSelectedCharger] = useState<Charger | null>(null);
  
  const [bookings, setBookings] = useState<BookingSlot[]>(() => {
    const stored = localStorage.getItem(STORAGE_KEYS.BOOKINGS);
    if (stored) {
      const parsed = JSON.parse(stored);
      // Convert date strings back to Date objects
      return parsed.map((booking: any) => ({
        ...booking,
        startTime: new Date(booking.startTime),
        endTime: new Date(booking.endTime),
      }));
    }
    return [];
  });
  
  const [transactions, setTransactions] = useState<Transaction[]>(() => {
    const stored = localStorage.getItem(STORAGE_KEYS.TRANSACTIONS);
    if (stored) {
      const parsed = JSON.parse(stored);
      // Convert date strings back to Date objects
      return parsed.map((transaction: any) => ({
        ...transaction,
        timestamp: new Date(transaction.timestamp),
      }));
    }
    return [];
  });

  // User management
  const addUser = async (newUser: User): Promise<boolean> => {
    try {
      const response = await fetch('http://localhost:8000/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newUser)
      });
      
      if (!response.ok) {
        const errData = await response.json();
        console.error('Registration failed:', errData.error);
        return false;
      }

      // Keep local state fallback to sync context
      const updatedUsers = [...users, newUser];
      setUsers(updatedUsers);
      localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(updatedUsers));
      return true;
    } catch (error) {
      console.error(error);
      return false;
    }
  };

  const loginUser = async (email: string, password: string, role: UserRole): Promise<User | null> => {
    try {
      const response = await fetch('http://localhost:8000/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password, role })
      });
      
      if (!response.ok) {
        const errData = await response.json();
        console.error('Login failed:', errData.error);
        return null;
      }
      
      const data = await response.json();
      return data.user as User;
    } catch (error) {
      console.error(error);
      return null;
    }
  };

  // Charger management
  const addCharger = (charger: Charger) => {
    const updatedChargers = [...chargers, charger];
    setChargers(updatedChargers);
    localStorage.setItem(STORAGE_KEYS.CHARGERS, JSON.stringify(updatedChargers));
  };

  const updateCharger = (chargerId: string, updates: Partial<Charger>) => {
    const updatedChargers = chargers.map(c =>
      c.id === chargerId ? { ...c, ...updates } : c
    );
    setChargers(updatedChargers);
    localStorage.setItem(STORAGE_KEYS.CHARGERS, JSON.stringify(updatedChargers));
  };

  // Session management
  const addChargingSession = (session: ChargingSession) => {
    const updatedSessions = [...chargingSessions, session];
    setChargingSessions(updatedSessions);
    localStorage.setItem(STORAGE_KEYS.SESSIONS, JSON.stringify(updatedSessions));
  };

  // Booking management
  const addBooking = (booking: BookingSlot) => {
    const updatedBookings = [...bookings, booking];
    setBookings(updatedBookings);
    localStorage.setItem(STORAGE_KEYS.BOOKINGS, JSON.stringify(updatedBookings));
  };

  const updateBookingStatus = (bookingId: string, status: BookingSlot['status']) => {
    const updatedBookings = bookings.map(booking =>
      booking.id === bookingId ? { ...booking, status } : booking
    );
    setBookings(updatedBookings);
    localStorage.setItem(STORAGE_KEYS.BOOKINGS, JSON.stringify(updatedBookings));
  };

  // Transaction management
  const addTransaction = (transaction: Transaction) => {
    const updatedTransactions = [...transactions, transaction];
    setTransactions(updatedTransactions);
    localStorage.setItem(STORAGE_KEYS.TRANSACTIONS, JSON.stringify(updatedTransactions));
  };

  return (
    <AppContext.Provider
      value={{
        user,
        setUser,
        userRole,
        setUserRole,
        users,
        addUser,
        loginUser,
        chargers,
        addCharger,
        updateCharger,
        activeSession,
        setActiveSession,
        chargingSessions,
        addChargingSession,
        selectedCharger,
        setSelectedCharger,
        bookings,
        addBooking,
        updateBookingStatus,
        transactions,
        addTransaction,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}