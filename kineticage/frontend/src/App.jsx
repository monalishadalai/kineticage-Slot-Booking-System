import { Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';

import MainLayout from './layouts/MainLayout';
import DashboardLayout from './layouts/DashboardLayout';
import AdminLayout from './layouts/AdminLayout';
import ProtectedRoute from './components/ProtectedRoute';

import Home from './pages/Home';
import Services from './pages/Services';
import About from './pages/About';
import Contact from './pages/Contact';
import Login from './pages/Login';
import Register from './pages/Register';
import NotFound from './pages/NotFound';

import CustomerDashboard from './pages/CustomerDashboard';
import BookSlot from './pages/BookSlot';
import BookingHistory from './pages/BookingHistory';
import Profile from './pages/Profile';

import AdminDashboard from './pages/AdminDashboard';
import ManageServices from './pages/ManageServices';
import ManageSlots from './pages/ManageSlots';
import ManageBookings from './pages/ManageBookings';
import ManageUsers from './pages/ManageUsers';

function App() {
  return (
    <>
      <Toaster position="top-right" toastOptions={{ duration: 3500 }} />
      <Routes>
        {/* Public site */}
        <Route element={<MainLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/services" element={<Services />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          {/* Public "book this service" link — requires login */}
          <Route
            path="/book/:serviceId"
            element={
              <ProtectedRoute roles={['customer']}>
                <BookSlot />
              </ProtectedRoute>
            }
          />
        </Route>

        {/* Customer dashboard */}
        <Route
          element={
            <ProtectedRoute roles={['customer']}>
              <DashboardLayout />
            </ProtectedRoute>
          }
        >
          <Route path="/dashboard" element={<CustomerDashboard />} />
          <Route path="/dashboard/book" element={<BookSlot />} />
          <Route path="/dashboard/history" element={<BookingHistory />} />
          <Route path="/dashboard/profile" element={<Profile />} />
        </Route>

        {/* Admin dashboard */}
        <Route
          element={
            <ProtectedRoute roles={['admin']}>
              <AdminLayout />
            </ProtectedRoute>
          }
        >
          <Route path="/admin/dashboard" element={<AdminDashboard />} />
          <Route path="/admin/services" element={<ManageServices />} />
          <Route path="/admin/slots" element={<ManageSlots />} />
          <Route path="/admin/bookings" element={<ManageBookings />} />
          <Route path="/admin/users" element={<ManageUsers />} />
        </Route>

        <Route path="*" element={<NotFound />} />
      </Routes>
    </>
  );
}

export default App;
