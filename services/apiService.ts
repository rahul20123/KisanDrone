const API_BASE = 'http://localhost:5000/api';

// ===== AUTH =====
export const registerUser = async (userData: { name: string; email: string; phone: string; password: string; role: string }) => {
  const response = await fetch(`${API_BASE}/auth/register`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(userData)
  });
  return response.json();
};

export const loginUser = async (email: string, password: string) => {
  const response = await fetch(`${API_BASE}/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password })
  });
  return response.json();
};

export const getUser = async (id: number) => {
  const response = await fetch(`${API_BASE}/users/${id}`);
  return response.json();
};

// ===== DRONES =====
export const registerDrone = async (droneData: { operator_id: number; model: string; registration_number: string }) => {
  const response = await fetch(`${API_BASE}/drones`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(droneData)
  });
  return response.json();
};

export const getOperatorDrones = async (operatorId: number) => {
  const response = await fetch(`${API_BASE}/drones/operator/${operatorId}`);
  return response.json();
};

export const getAvailableDrones = async () => {
  const response = await fetch(`${API_BASE}/drones/available`);
  return response.json();
};

// ===== BOOKINGS =====
export const createBooking = async (bookingData: any) => {
  const response = await fetch(`${API_BASE}/bookings`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(bookingData)
  });
  return response.json();
};

export const getFarmerBookings = async (farmerId: number) => {
  const response = await fetch(`${API_BASE}/bookings/farmer/${farmerId}`);
  return response.json();
};

export const getOperatorBookings = async (operatorId: number) => {
  const response = await fetch(`${API_BASE}/bookings/operator/${operatorId}`);
  return response.json();
};

export const updateBookingStatus = async (bookingId: number, status: string) => {
  const response = await fetch(`${API_BASE}/bookings/${bookingId}/status`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ status })
  });
  return response.json();
};

// ===== PAYMENTS =====
export const createPayment = async (paymentData: { booking_id: number; amount: number; payment_method: string }) => {
  const response = await fetch(`${API_BASE}/payments`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(paymentData)
  });
  return response.json();
};

export const getBookingPayments = async (bookingId: number) => {
  const response = await fetch(`${API_BASE}/payments/booking/${bookingId}`);
  return response.json();
};

// ===== WALLET =====
export const getWalletBalance = async (userId: number) => {
  const response = await fetch(`${API_BASE}/wallet/${userId}`);
  return response.json();
};

export const addWalletFunds = async (userId: number, amount: number) => {
  const response = await fetch(`${API_BASE}/wallet/${userId}/add`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ amount })
  });
  return response.json();
};
