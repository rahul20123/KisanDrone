# KisanDrone Backend

Node.js + Express + SQLite backend for the professional drone booking platform.

## Setup

1. **Install dependencies:**
   ```bash
   cd backend
   npm install
   ```

2. **Create `.env` file** (already provided with defaults):
   ```
   PORT=5000
   API_KEY=your_gemini_api_key_here
   NODE_ENV=development
   ```

3. **Start the server:**
   ```bash
   npm run dev
   ```

Server will run on `http://localhost:5000`

## Database Schema

### Users Table
- Stores farmer, operator, and admin user data
- Fields: id, name, email, phone, password, role, status, kyc_verified

### Drones Table
- Stores drone information for operators
- Fields: id, operator_id, model, registration_number, status

### Bookings Table
- Stores drone booking requests from farmers
- Fields: id, farmer_id, operator_id, drone_id, booking_date, service_type, status

### Payments Table
- Stores payment records for bookings
- Fields: id, booking_id, amount, payment_method, status

### Wallet Table
- Stores user wallet balance
- Fields: id, user_id, balance

## API Endpoints

### Auth
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/users/:id` - Get user profile

### Drones
- `POST /api/drones` - Register drone
- `GET /api/drones/operator/:operator_id` - Get operator's drones
- `GET /api/drones/available` - Get available drones

### Bookings
- `POST /api/bookings` - Create booking
- `GET /api/bookings/farmer/:farmer_id` - Get farmer bookings
- `GET /api/bookings/operator/:operator_id` - Get operator jobs
- `PATCH /api/bookings/:id/status` - Update booking status

### Payments
- `POST /api/payments` - Record payment
- `GET /api/payments/booking/:booking_id` - Get payment history

### Wallet
- `GET /api/wallet/:user_id` - Get wallet balance
- `POST /api/wallet/:user_id/add` - Add funds to wallet

## Frontend Integration

The frontend connects via `services/apiService.ts`. Update `.env` if backend URL differs.
