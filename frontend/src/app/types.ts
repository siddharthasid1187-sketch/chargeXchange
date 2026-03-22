// Type definitions for ChargeXchange

export type UserRole = 'ev-user' | 'charger-owner';

export type ChargerStatus = 'available' | 'occupied' | 'reserved';

export type ChargerType = 'fast' | 'standard';

export interface Location {
  lat: number;
  lng: number;
  address: string;
}

export interface Charger {
  id: string;
  name: string;
  ownerId: string;
  ownerName: string;
  location: Location;
  pricePerKwh: number;
  chargerType: ChargerType;
  powerOutput: number; // in kW
  status: ChargerStatus;
  distance?: number; // in km
}

export interface User {
  id: string;
  name: string;
  email: string;
  password: string; // Added for authentication
  role: UserRole;
  evModel?: string;
  walletAddress: string;
  batteryLevel?: number;
}

export interface BookingSlot {
  id: string;
  chargerId: string;
  userId: string;
  userName: string;
  startTime: Date;
  endTime: Date;
  estimatedCost: number;
  status: 'pending' | 'confirmed' | 'active' | 'completed' | 'cancelled';
}

export interface ChargingSession {
  id: string;
  chargerId: string;
  chargerName: string;
  userId: string;
  startTime: Date;
  endTime?: Date;
  energyConsumed: number; // in kWh
  cost: number;
  batteryProgress: number; // percentage
  status: 'active' | 'completed';
}

export interface Transaction {
  id: string;
  fromUserId: string;
  toUserId: string;
  amount: number;
  timestamp: Date;
  sessionId: string;
  transactionHash: string;
  status: 'pending' | 'confirmed';
}

export interface Notification {
  id: string;
  userId: string;
  title: string;
  message: string;
  timestamp: Date;
  read: boolean;
  type: 'info' | 'success' | 'warning';
}