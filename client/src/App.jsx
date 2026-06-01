import React, { lazy, Suspense } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Toaster } from 'react-hot-toast';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { WhatsAppButton } from './components/WhatsAppButton';
import { useAuthStore } from './store/authStore';
import './index.css';

// Lazy load pages
const HomePage = lazy(() => import('./pages/HomePage').then(m => ({ default: m.HomePage })));
const ContactPage = lazy(() => import('./pages/ContactPage').then(m => ({ default: m.ContactPage })));
const ToursPage = lazy(() => import('./pages/ToursPage').then(m => ({ default: m.ToursPage })));
const AboutPage = lazy(() => import('./pages/AboutPage').then(m => ({ default: m.AboutPage })));
const FlightsPage = lazy(() => import('./pages/FlightsPage').then(m => ({ default: m.FlightsPage })));
const ServicesPage = lazy(() => import('./pages/ServicesPage').then(m => ({ default: m.ServicesPage })));
const VisasPage = lazy(() => import('./pages/VisasPage').then(m => ({ default: m.VisasPage })));
const NotFoundPage = lazy(() => import('./pages/NotFoundPage').then(m => ({ default: m.NotFoundPage })));
const PackageDetailPage = lazy(() => import('./pages/PackageDetailPage').then(m => ({ default: m.PackageDetailPage })));
const AdminLoginPage = lazy(() => import('./pages/AdminLoginPage').then(m => ({ default: m.AdminLoginPage })));
const AdminDashboardPage = lazy(() => import('./pages/AdminDashboardPage').then(m => ({ default: m.AdminDashboardPage })));
const AdminBookingsPage = lazy(() => import('./pages/AdminBookingsPage').then(m => ({ default: m.AdminBookingsPage })));
const AdminInquiriesPage = lazy(() => import('./pages/AdminInquiriesPage').then(m => ({ default: m.AdminInquiriesPage })));

const queryClient = new QueryClient({
  defaultOptions: {
    queries: { staleTime: 5 * 60 * 1000, retry: 1 },
    mutations: { retry: 1 }
  }
});

// Protected Route Component
const ProtectedRoute = ({ children }) => {
  const isAuthenticated = useAuthStore(state => !!state.token);
  
  if (!isAuthenticated) {
    return <Navigate to="/admin/login" replace />;
  }
  
  return children;
};

// Layout Component for Public Pages
const PublicLayout = ({ children }) => (
  <>
    <Navbar />
    <main className="pt-0">{children}</main>
    <Footer />
    <WhatsAppButton />
  </>
);

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <Router>
        <Suspense fallback={<div className="min-h-screen bg-gradient-navy animate-pulse" />}>
          <Routes>
            {/* Public Routes */}
            <Route
              path="/"
              element={
                <PublicLayout>
                  <HomePage />
                </PublicLayout>
              }
            />
            <Route
              path="/flights"
              element={
                <PublicLayout>
                  <FlightsPage />
                </PublicLayout>
              }
            />
            <Route
              path="/national-tours"
              element={
                <PublicLayout>
                  <ToursPage category="national-tour" />
                </PublicLayout>
              }
            />
            <Route
              path="/family-tours"
              element={
                <PublicLayout>
                  <ToursPage category="family-tour" />
                </PublicLayout>
              }
            />
            <Route
              path="/business-tours"
              element={
                <PublicLayout>
                  <ToursPage category="business-tour" />
                </PublicLayout>
              }
            />
            <Route
              path="/umrah"
              element={
                <PublicLayout>
                  <ToursPage category="umrah" />
                </PublicLayout>
              }
            />
            <Route
              path="/visas"
              element={
                <PublicLayout>
                  <VisasPage />
                </PublicLayout>
              }
            />
            <Route
              path="/services"
              element={
                <PublicLayout>
                  <ServicesPage />
                </PublicLayout>
              }
            />
            <Route
              path="/group-tours"
              element={
                <PublicLayout>
                  <ToursPage category="group-tour" />
                </PublicLayout>
              }
            />
            <Route
              path="/contact"
              element={
                <PublicLayout>
                  <ContactPage />
                </PublicLayout>
              }
            />
            <Route
              path="/packages/:id"
              element={
                <PublicLayout>
                  <PackageDetailPage />
                </PublicLayout>
              }
            />
            <Route
              path="/about"
              element={
                <PublicLayout>
                  <AboutPage />
                </PublicLayout>
              }
            />

            {/* Admin Routes */}
            <Route path="/admin/login" element={<AdminLoginPage />} />
            <Route
              path="/admin"
              element={
                <ProtectedRoute>
                  <AdminDashboardPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/admin/bookings"
              element={
                <ProtectedRoute>
                  <AdminBookingsPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/admin/inquiries"
              element={
                <ProtectedRoute>
                  <AdminInquiriesPage />
                </ProtectedRoute>
              }
            />

            {/* Catch All */}
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </Suspense>
      </Router>

      {/* Toast Notifications */}
      <Toaster
        position="top-right"
        toastOptions={{
          style: {
            background: '#0B1426',
            color: '#F5F0E8',
            border: '1px solid #C9A84C'
          }
        }}
      />
    </QueryClientProvider>
  );
}

export default App;
