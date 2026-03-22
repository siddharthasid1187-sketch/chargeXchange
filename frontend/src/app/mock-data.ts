// Mock data for ChargeXchange
import { Charger, User, ChargingSession, Transaction, Notification, BookingSlot } from './types';

export const mockUser: User = {
  id: 'user-1',
  name: 'Alex Johnson',
  email: 'alex@example.com',
  role: 'ev-user',
  evModel: 'Tesla Model 3',
  walletAddress: '0x742d35Cc6634C0532925a3b844Bc9e7595f0bEb',
  batteryLevel: 45,
};

export const mockOwnerUser: User = {
  id: 'owner-1',
  name: 'Sarah Chen',
  email: 'sarah@example.com',
  role: 'charger-owner',
  walletAddress: '0x8ba1f109551bD432803012645Ac136ddd64DBA72',
};

export const mockChargers: Charger[] = [
  {
    id: 'charger-1',
    name: 'Downtown Plaza Charger',
    ownerId: 'owner-1',
    ownerName: 'Sarah Chen',
    location: {
      lat: 40.7589,
      lng: -73.9851,
      address: '123 Main St, New York, NY',
    },
    pricePerKwh: 18,
    chargerType: 'fast',
    powerOutput: 150,
    status: 'available',
    distance: 0.5,
  },
  {
    id: 'charger-2',
    name: 'Central Park Station',
    ownerId: 'owner-2',
    ownerName: 'Mike Davis',
    location: {
      lat: 40.7829,
      lng: -73.9654,
      address: '456 Park Ave, New York, NY',
    },
    pricePerKwh: 15,
    chargerType: 'standard',
    powerOutput: 50,
    status: 'occupied',
    distance: 1.2,
  },
  {
    id: 'charger-3',
    name: 'Harbor View Fast Charge',
    ownerId: 'owner-3',
    ownerName: 'Emily White',
    location: {
      lat: 40.7489,
      lng: -74.0060,
      address: '789 Harbor Rd, New York, NY',
    },
    pricePerKwh: 22,
    chargerType: 'fast',
    powerOutput: 250,
    status: 'available',
    distance: 2.1,
  },
  {
    id: 'charger-4',
    name: 'Green Energy Hub',
    ownerId: 'owner-1',
    ownerName: 'Sarah Chen',
    location: {
      lat: 40.7614,
      lng: -73.9776,
      address: '321 Green St, New York, NY',
    },
    pricePerKwh: 16,
    chargerType: 'standard',
    powerOutput: 75,
    status: 'reserved',
    distance: 0.8,
  },
  {
    id: 'charger-5',
    name: 'West Side Charging Point',
    ownerId: 'owner-4',
    ownerName: 'John Smith',
    location: {
      lat: 40.7749,
      lng: -73.9918,
      address: '555 West End Ave, New York, NY',
    },
    pricePerKwh: 17,
    chargerType: 'fast',
    powerOutput: 180,
    status: 'available',
    distance: 1.5,
  },
];

export const mockChargingSessions: ChargingSession[] = [
  {
    id: 'session-1',
    chargerId: 'charger-1',
    chargerName: 'Downtown Plaza Charger',
    userId: 'user-1',
    startTime: new Date('2026-03-22T10:30:00'),
    endTime: new Date('2026-03-22T11:45:00'),
    energyConsumed: 45.5,
    cost: 819,
    batteryProgress: 100,
    status: 'completed',
  },
  {
    id: 'session-2',
    chargerId: 'charger-3',
    chargerName: 'Harbor View Fast Charge',
    userId: 'user-1',
    startTime: new Date('2026-03-20T14:00:00'),
    endTime: new Date('2026-03-20T15:20:00'),
    energyConsumed: 52.3,
    cost: 1151,
    batteryProgress: 100,
    status: 'completed',
  },
  {
    id: 'session-3',
    chargerId: 'charger-4',
    chargerName: 'Green Energy Hub',
    userId: 'user-1',
    startTime: new Date('2026-03-18T09:15:00'),
    endTime: new Date('2026-03-18T11:00:00'),
    energyConsumed: 38.7,
    cost: 619,
    batteryProgress: 100,
    status: 'completed',
  },
];

export const mockActiveSession: ChargingSession = {
  id: 'session-active',
  chargerId: 'charger-1',
  chargerName: 'Downtown Plaza Charger',
  userId: 'user-1',
  startTime: new Date(),
  energyConsumed: 12.5,
  cost: 225,
  batteryProgress: 65,
  status: 'active',
};

export const mockTransactions: Transaction[] = [
  {
    id: 'tx-1',
    fromUserId: 'user-1',
    toUserId: 'owner-1',
    amount: 819,
    timestamp: new Date('2026-03-22T11:45:00'),
    sessionId: 'session-1',
    transactionHash: '0xf4e3b56c7d8a9b0c1e2f3a4b5c6d7e8f9a0b1c2d3e4f5a6b7c8d9e0f1a2b3c4d',
    status: 'confirmed',
  },
  {
    id: 'tx-2',
    fromUserId: 'user-1',
    toUserId: 'owner-3',
    amount: 1151,
    timestamp: new Date('2026-03-20T15:20:00'),
    sessionId: 'session-2',
    transactionHash: '0xa1b2c3d4e5f6a7b8c9d0e1f2a3b4c5d6e7f8a9b0c1d2e3f4a5b6c7d8e9f0a1b2',
    status: 'confirmed',
  },
  {
    id: 'tx-3',
    fromUserId: 'user-1',
    toUserId: 'owner-1',
    amount: 619,
    timestamp: new Date('2026-03-18T11:00:00'),
    sessionId: 'session-3',
    transactionHash: '0xc3d4e5f6a7b8c9d0e1f2a3b4c5d6e7f8a9b0c1d2e3f4a5b6c7d8e9f0a1b2c3d4',
    status: 'confirmed',
  },
];

export const mockNotifications: Notification[] = [
  {
    id: 'notif-1',
    userId: 'user-1',
    title: 'Charging Complete',
    message: 'Your EV charging session at Downtown Plaza Charger is complete!',
    timestamp: new Date('2026-03-22T11:45:00'),
    read: false,
    type: 'success',
  },
  {
    id: 'notif-2',
    userId: 'user-1',
    title: 'Charger Available Nearby',
    message: 'West Side Charging Point is now available 1.5 km away',
    timestamp: new Date('2026-03-22T09:30:00'),
    read: false,
    type: 'info',
  },
  {
    id: 'notif-3',
    userId: 'user-1',
    title: 'Reservation Reminder',
    message: 'Your reservation at Green Energy Hub starts in 30 minutes',
    timestamp: new Date('2026-03-21T14:30:00'),
    read: true,
    type: 'warning',
  },
];

export const mockBookingRequests: BookingSlot[] = [
  {
    id: 'booking-1',
    chargerId: 'charger-1',
    userId: 'user-2',
    userName: 'Michael Brown',
    startTime: new Date('2026-03-23T10:00:00'),
    endTime: new Date('2026-03-23T11:30:00'),
    estimatedCost: 945,
    status: 'pending',
  },
  {
    id: 'booking-2',
    chargerId: 'charger-4',
    userId: 'user-3',
    userName: 'Jessica Lee',
    startTime: new Date('2026-03-23T14:00:00'),
    endTime: new Date('2026-03-23T15:30:00'),
    estimatedCost: 775,
    status: 'pending',
  },
  {
    id: 'booking-3',
    chargerId: 'charger-1',
    userId: 'user-4',
    userName: 'David Kim',
    startTime: new Date('2026-03-24T09:00:00'),
    endTime: new Date('2026-03-24T10:00:00'),
    estimatedCost: 650,
    status: 'confirmed',
  },
];

export const mockOwnerEarnings = {
  totalEarnings: 145280,
  dailyIncome: 6400,
  weeklyIncome: 28950,
  monthlyIncome: 145280,
  totalEnergySupplied: 8524.5, // kWh
  activeChargers: 2,
  totalChargers: 2,
  currentSessions: 1,
};

export const mockOwnerStats = {
  earningsData: [
    { date: 'Mon', earnings: 4350 },
    { date: 'Tue', earnings: 4720 },
    { date: 'Wed', earnings: 3995 },
    { date: 'Thu', earnings: 4890 },
    { date: 'Fri', earnings: 5635 },
    { date: 'Sat', earnings: 5390 },
    { date: 'Sun', earnings: 6400 },
  ],
  usageData: [
    { hour: '00:00', usage: 2 },
    { hour: '04:00', usage: 1 },
    { hour: '08:00', usage: 8 },
    { hour: '12:00', usage: 12 },
    { hour: '16:00', usage: 15 },
    { hour: '20:00', usage: 10 },
    { hour: '23:59', usage: 5 },
  ],
};