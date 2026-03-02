# MediCare - Medical Appointment & Records Management System

A full-stack mobile application built with the MERN stack (MongoDB, Express, React Native/Expo, Node.js).

## Features
- **User Authentication**: Signup and Login with JWT.
- **Appointment Booking**: Real-time clash prevention logic (Same doctor, same date, same time).
- **Dashboard**: Quick access to all features.
- **Records Management**: Upload and view medical records.
- **Profile Management**: View and update user profile details.
- **Appointment History**: Track upcoming and past appointments.

---

## 🚀 Getting Started

### Prerequisites
- Node.js (v18+)
- MongoDB Atlas Account
- Expo Go app on your phone (for mobile testing)

### Backend Setup
1. Navigate to the backend directory:
   ```bash
   cd backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Configure Environment Variables:
   Create a `.env` file in the `backend/` folder:
   ```env
   PORT=5000
   MONGO_URI=your_mongodb_atlas_uri
   JWT_SECRET=your_secret_key
   NODE_ENV=development
   ```
4. Start the server:
   ```bash
   npm run dev
   # OR
   node server.js
   ```

### Frontend Setup
1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Update API URL:
   Open `frontend/services/api.js` and update `API_URL` with your local machine's IP address (e.g., `http://192.168.1.10:5000/api`).
4. Start Expo:
   ```bash
   npx expo start
   ```
5. Scan the QR code with your Expo Go app.

---

## 🛠️ API Testing (Postman Examples)

### Authentication
- **POST** `/api/auth/signup`
  ```json
  {
    "name": "John Doe",
    "email": "john@example.com",
    "password": "password123",
    "phone": "1234567890"
  }
  ```
- **POST** `/api/auth/login`
  ```json
  {
    "email": "john@example.com",
    "password": "password123"
  }
  ```

### Appointments
- **POST** `/api/appointments/book` (Requires Token)
  ```json
  {
    "doctorName": "Dr. Smith",
    "date": "2024-12-25",
    "time": "10:00 AM"
  }
  ```
- **GET** `/api/appointments/upcoming` (Requires Token)

---

## 📂 Project Structure
- `backend/`: Node.js Express server.
- `frontend/`: React Native Expo application.
- `backend/uploads/`: Local storage for uploaded records.
