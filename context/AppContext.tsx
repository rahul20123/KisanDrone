
import React, { createContext, useContext, useState, useEffect, useRef } from 'react';
import { User, UserRole, Booking, BookingStatus, ServiceType } from '../types';

interface AppContextType {
  user: User | null;
  role: UserRole;
  language: 'en' | 'hi';
  bookings: Booking[];
  walletBalance: number;
  activeTab: string;
  operatorLocation: { lat: number; lng: number } | null;
  login: (phone: string, role: UserRole) => void;
  logout: () => void;
  setLanguage: (lang: 'en' | 'hi') => void;
  setRole: (role: UserRole) => void;
  setActiveTab: (tab: string) => void;
  addBooking: (booking: Omit<Booking, 'id' | 'status' | 'date'>) => void;
  updateBookingStatus: (bookingId: string, status: BookingStatus) => void;
  assignOperator: (bookingId: string, operatorId: string, operatorName: string) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [role, setRoleState] = useState<UserRole>('FARMER');
  const [language, setLanguage] = useState<'en' | 'hi'>('hi');
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [walletBalance, setWalletBalance] = useState(2500);
  const [activeTab, setActiveTab] = useState('HOME');
  const [operatorLocation, setOperatorLocation] = useState<{ lat: number; lng: number } | null>(null);
  
  const simulationInterval = useRef<number | null>(null);

  useEffect(() => {
    const savedUser = localStorage.getItem('kisan_user');
    const savedBookings = localStorage.getItem('kisan_bookings');
    if (savedUser) {
      const parsedUser = JSON.parse(savedUser);
      setUser(parsedUser);
      setRoleState(parsedUser.role);
    }
    if (savedBookings) setBookings(JSON.parse(savedBookings));
  }, []);

  useEffect(() => {
    localStorage.setItem('kisan_bookings', JSON.stringify(bookings));
  }, [bookings]);

  useEffect(() => {
    const activeJob = bookings.find(b => b.status === BookingStatus.ON_THE_WAY || b.status === BookingStatus.IN_PROGRESS);
    
    if (activeJob && !simulationInterval.current) {
      let currentLat = activeJob.farmLocation.lat + 0.005;
      let currentLng = activeJob.farmLocation.lng + 0.005;
      setOperatorLocation({ lat: currentLat, lng: currentLng });

      simulationInterval.current = window.setInterval(() => {
        setOperatorLocation(prev => {
          if (!prev) return null;
          const dLat = (activeJob.farmLocation.lat - prev.lat) * 0.1;
          const dLng = (activeJob.farmLocation.lng - prev.lng) * 0.1;
          if (Math.abs(dLat) < 0.00001 && Math.abs(dLng) < 0.00001) return prev;
          return { lat: prev.lat + dLat, lng: prev.lng + dLng };
        });
      }, 2000);
    } else if (!activeJob && simulationInterval.current) {
      clearInterval(simulationInterval.current);
      simulationInterval.current = null;
      setOperatorLocation(null);
    }

    return () => {
      if (simulationInterval.current) clearInterval(simulationInterval.current);
    };
  }, [bookings]);

  const login = (phone: string, role: UserRole) => {
    const newUser: User = {
      id: Math.random().toString(36).substr(2, 9),
      name: role === 'FARMER' ? 'Kishan Lal' : 'Rahul Operator',
      phone,
      role,
      kycStatus: role === 'OPERATOR' ? 'VERIFIED' : undefined
    };
    setUser(newUser);
    setRoleState(role);
    setActiveTab(role === 'FARMER' ? 'HOME' : role === 'OPERATOR' ? 'JOBS' : 'STATS');
    localStorage.setItem('kisan_user', JSON.stringify(newUser));
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('kisan_user');
  };

  const setRole = (newRole: UserRole) => {
    setRoleState(newRole);
    setActiveTab(newRole === 'FARMER' ? 'HOME' : newRole === 'OPERATOR' ? 'JOBS' : 'STATS');
    if (user) {
      const updated = { ...user, role: newRole };
      setUser(updated);
      localStorage.setItem('kisan_user', JSON.stringify(updated));
    }
  };

  const addBooking = (bookingData: Omit<Booking, 'id' | 'status' | 'date'>) => {
    const newBooking: Booking = {
      ...bookingData,
      id: `BK-${Date.now()}`,
      status: BookingStatus.PENDING,
      date: new Date().toLocaleDateString()
    };
    setBookings(prev => [newBooking, ...prev]);
  };

  const updateBookingStatus = (bookingId: string, status: BookingStatus) => {
    setBookings(prev => prev.map(b => b.id === bookingId ? { ...b, status } : b));
    if (status === BookingStatus.COMPLETED) {
      setWalletBalance(prev => prev + 400);
    }
  };

  const assignOperator = (bookingId: string, operatorId: string, operatorName: string) => {
    setBookings(prev => prev.map(b => 
      b.id === bookingId ? { ...b, status: BookingStatus.ASSIGNED, operatorId, operatorName } : b
    ));
  };

  return (
    <AppContext.Provider value={{ 
      user, role, language, bookings, walletBalance, activeTab, operatorLocation,
      login, logout, setLanguage, setRole, setActiveTab, addBooking, updateBookingStatus, assignOperator 
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used within AppProvider');
  return context;
};
