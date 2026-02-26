import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AuthProvider } from './context/AuthContext';
import { SocketProvider } from './context/SocketContext';

// Layout
import Layout from './components/layout/Layout';
import ProtectedRoute from './components/layout/ProtectedRoute';

// Pages
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import ForgotPassword from './pages/ForgotPassword';
import ResetPassword from './pages/ResetPassword';
import CarsList from './pages/CarsList';
import CarDetails from './pages/CarDetails';
import Dashboard from './pages/Dashboard';
import MyBookings from './pages/MyBookings';
import AddCar from './pages/AddCar';
import EditCar from './pages/EditCar';
import MyCars from './pages/MyCars';
import RenterBookings from './pages/RenterBookings';
import AdminDashboard from './pages/admin/AdminDashboard';
import AdminUsers from './pages/admin/AdminUsers';
import AdminCars from './pages/admin/AdminCars';
import AdminBookings from './pages/admin/AdminBookings';
import Profile from './pages/Profile';
import Chat from './pages/Chat';
import NotFound from './pages/NotFound';

function App() {
  return (
    <Router>
      <AuthProvider>
        <SocketProvider>
          <Toaster
            position="top-right"
            toastOptions={{
              duration: 4000,
              style: {
                background: '#363636',
                color: '#fff',
              },
              success: {
                duration: 3000,
                iconTheme: {
                  primary: '#10b981',
                  secondary: '#fff',
                },
              },
              error: {
                duration: 4000,
                iconTheme: {
                  primary: '#ef4444',
                  secondary: '#fff',
                },
              },
            }}
          />
          <Routes>
            <Route path="/" element={<Layout />}>
              {/* Public Routes */}
              <Route index element={<Home />} />
              <Route path="login" element={<Login />} />
              <Route path="register" element={<Register />} />
              <Route path="forgot-password" element={<ForgotPassword />} />
              <Route path="reset-password" element={<ResetPassword />} />
              <Route path="cars" element={<CarsList />} />
              <Route path="cars/:id" element={<CarDetails />} />

              {/* Protected Routes - All Authenticated Users */}
              <Route
                path="dashboard"
                element={
                  <ProtectedRoute>
                    <Dashboard />
                  </ProtectedRoute>
                }
              />
              <Route
                path="profile"
                element={
                  <ProtectedRoute>
                    <Profile />
                  </ProtectedRoute>
                }
              />
              <Route
                path="my-bookings"
                element={
                  <ProtectedRoute>
                    <MyBookings />
                  </ProtectedRoute>
                }
              />

              {/* Renter Routes */}
              <Route
                path="add-car"
                element={
                  <ProtectedRoute roles={['RENTER']}>
                    <AddCar />
                  </ProtectedRoute>
                }
              />
              <Route
                path="my-cars"
                element={
                  <ProtectedRoute roles={['RENTER']}>
                    <MyCars />
                  </ProtectedRoute>
                }
              />
              <Route
                path="edit-car/:id"
                element={
                  <ProtectedRoute roles={['RENTER']}>
                    <EditCar />
                  </ProtectedRoute>
                }
              />
              <Route
                path="renter-bookings"
                element={
                  <ProtectedRoute roles={['RENTER', 'ADMIN']}>
                    <RenterBookings />
                  </ProtectedRoute>
                }
              />

              {/* Admin Routes */}
              <Route
                path="admin"
                element={
                  <ProtectedRoute roles={['ADMIN', 'SUPERADMIN']}>
                    <AdminDashboard />
                  </ProtectedRoute>
                }
              />
              <Route
                path="admin/users"
                element={
                  <ProtectedRoute roles={['ADMIN', 'SUPERADMIN']}>
                    <AdminUsers />
                  </ProtectedRoute>
                }
              />
              <Route
                path="admin/cars"
                element={
                  <ProtectedRoute roles={['ADMIN', 'SUPERADMIN']}>
                    <AdminCars />
                  </ProtectedRoute>
                }
              />
              <Route
                path="admin/bookings"
                element={
                  <ProtectedRoute roles={['ADMIN', 'SUPERADMIN']}>
                    <AdminBookings />
                  </ProtectedRoute>
                }
              />

              <Route
                path="chat/:bookingId"
                element={
                  <ProtectedRoute>
                    <Chat />
                  </ProtectedRoute>
                }
              />
              {/* 404 */}
              <Route path="*" element={<NotFound />} />
            </Route>
          </Routes>
        </SocketProvider>
      </AuthProvider>
    </Router>
  );
}

export default App;
