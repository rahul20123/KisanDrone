
export type UserRole = 'FARMER' | 'OPERATOR' | 'ADMIN';

export interface User {
  id: string;
  name: string;
  phone: string;
  role: UserRole;
  location?: string;
  kycStatus?: 'PENDING' | 'VERIFIED' | 'REJECTED';
}

export enum ServiceType {
  PESTICIDE = 'Pesticide Spray',
  FERTILIZER = 'Fertilizer Spray',
  SURVEY = 'Crop Survey',
}

export enum BookingStatus {
  PENDING = 'Pending',
  ASSIGNED = 'Operator Assigned',
  ON_THE_WAY = 'On the way',
  IN_PROGRESS = 'In Progress',
  COMPLETED = 'Completed',
  CANCELLED = 'Cancelled'
}

export interface Booking {
  id: string;
  farmerId: string;
  farmerName: string;
  operatorId?: string;
  operatorName?: string;
  serviceType: ServiceType;
  areaAcre: number;
  totalPrice: number;
  status: BookingStatus;
  date: string;
  farmLocation: { lat: number; lng: number };
  completionPhotos?: string[];
  reportId?: string;
}

export interface WalletTransaction {
  id: string;
  amount: number;
  type: 'CREDIT' | 'DEBIT';
  description: string;
  date: string;
}

export interface AppLanguage {
  code: 'en' | 'hi';
  name: string;
}
