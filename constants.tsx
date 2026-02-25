
import React from 'react';
import { 
  Sprout, 
  Droplets, 
  Map, 
  User, 
  History, 
  LayoutDashboard, 
  Wallet, 
  CheckCircle,
  Clock,
  Navigation,
  ShieldCheck,
  Smartphone
} from 'lucide-react';

export const COLORS = {
  primary: '#10b981', // Emerald 500
  secondary: '#3b82f6', // Blue 500
  accent: '#f59e0b', // Amber 500
  background: '#f8fafc'
};

export const TRANSLATIONS = {
  en: {
    welcome: "Welcome to KisanDrone",
    slogan: "Modern Drones for Modern Farming",
    bookService: "Book Drone Service",
    myBookings: "My Bookings",
    profile: "Profile",
    selectService: "Select Service Type",
    pesticide: "Pesticide Spray",
    fertilizer: "Fertilizer Spray",
    survey: "Crop Survey",
    acreRate: "Rate per Acre: ₹500",
    calculateArea: "Calculate Area",
    confirmBooking: "Confirm Booking",
    payNow: "Pay with UPI",
    trackOrder: "Track Order",
    status: "Current Status",
    dashboard: "Dashboard",
    wallet: "Wallet",
    availableJobs: "Available Jobs",
    activeBookings: "Active Bookings",
    earnings: "Total Earnings",
    kyc: "KYC Verification",
    adminPanel: "Admin Web Portal",
    operatorList: "Drone Operators",
    bookingAnalytics: "Booking Analytics",
    switchRole: "Switch View (Demo)",
    otpLogin: "Login with OTP",
    enterPhone: "Enter Mobile Number",
    verify: "Verify OTP",
    hindi: "हिन्दी",
    english: "English"
  },
  hi: {
    welcome: "किशानड्रोन में आपका स्वागत है",
    slogan: "आधुनिक खेती के लिए आधुनिक ड्रोन",
    bookService: "ड्रोन सेवा बुक करें",
    myBookings: "मेरी बुकिंग",
    profile: "मेरी जानकारी",
    selectService: "सेवा का प्रकार चुनें",
    pesticide: "कीटनाशक छिड़काव",
    fertilizer: "खाद छिड़काव",
    survey: "फसल सर्वेक्षण",
    acreRate: "दर प्रति एकड़: ₹500",
    calculateArea: "क्षेत्रफल मापें",
    confirmBooking: "बुकिंग पक्की करें",
    payNow: "UPI से भुगतान करें",
    trackOrder: "ट्रैक करें",
    status: "वर्तमान स्थिति",
    dashboard: "डैशबोर्ड",
    wallet: "बटुआ",
    availableJobs: "उपलब्ध काम",
    activeBookings: "सक्रिय बुकिंग",
    earnings: "कुल कमाई",
    kyc: "KYC सत्यापन",
    adminPanel: "एडमिन पोर्टल",
    operatorList: "ड्रोन ऑपरेटर",
    bookingAnalytics: "बुकिंग विश्लेषण",
    switchRole: "भूमिका बदलें (डेमो)",
    otpLogin: "OTP से लॉगिन करें",
    enterPhone: "मोबाइल नंबर दर्ज करें",
    verify: "OTP सत्यापित करें",
    hindi: "हिन्दी",
    english: "English"
  }
};

export const MOCK_OPERATORS = [
  { id: 'op1', name: 'Rahul Sharma', phone: '9876543210', kycStatus: 'VERIFIED', rating: 4.8 },
  { id: 'op2', name: 'Amit Singh', phone: '9876543211', kycStatus: 'PENDING', rating: 4.5 },
];
