import { useEffect, lazy, Suspense } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { HelmetProvider } from 'react-helmet-async';
import { useAuthStore } from './store';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Loader from './components/Loader';
import Chatbot from './components/Chatbot';

// Lazy load pages
const Home = lazy(() => import('./pages/Home'));
const Services = lazy(() => import('./pages/Services'));
const ServiceDetail = lazy(() => import('./pages/ServiceDetail'));
const BookAppointment = lazy(() => import('./pages/BookAppointment'));
const Dashboard = lazy(() => import('./pages/Dashboard'));
const Login = lazy(() => import('./pages/Login'));
const Register = lazy(() => import('./pages/Register'));
const Gallery = lazy(() => import('./pages/Gallery'));
const About = lazy(() => import('./pages/About'));
const Academy = lazy(() => import('./pages/Academy'));
const Contact = lazy(() => import('./pages/Contact'));

// Protected Route
const ProtectedRoute = ({ children }) => {
  const { user, token } = useAuthStore();
  if (!user && !token) return <Navigate to="/login" replace />;
  return children;
};

function App() {
  const { token, getMe } = useAuthStore();

  useEffect(() => {
    if (token) {
      getMe();
    }
  }, [token]);

  return (
    <HelmetProvider>
      <BrowserRouter>
        <Toaster
          position="top-center"
          toastOptions={{
            duration: 4000,
            style: {
              fontFamily: "'Inter', sans-serif",
              fontSize: '0.88rem',
              borderRadius: '0px',
              background: '#0F141E',
              color: '#F1EEE8',
              border: '1px solid rgba(241,238,232,0.18)',
              padding: '12px 20px',
              boxShadow: 'none',
            },
            success: { iconTheme: { primary: '#B8893A', secondary: '#0F141E' } },
            error: { iconTheme: { primary: '#C44536', secondary: '#F1EEE8' } },
          }}
        />
        <Navbar />
        <Suspense fallback={<Loader />}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/services" element={<Services />} />
            <Route path="/services/:id" element={<ServiceDetail />} />
            <Route path="/gallery" element={<Gallery />} />
            <Route path="/about" element={<About />} />
            <Route path="/academy" element={<Academy />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route
              path="/book/:serviceId?"
              element={
                <ProtectedRoute>
                  <BookAppointment />
                </ProtectedRoute>
              }
            />
            <Route
              path="/dashboard"
              element={
                <ProtectedRoute>
                  <Dashboard />
                </ProtectedRoute>
              }
            />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Suspense>
        <Footer />
        <Chatbot />
      </BrowserRouter>
    </HelmetProvider>
  );
}

export default App;
