import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { Link, useNavigate } from 'react-router-dom';
import { bookingAPI } from '../services/api';
import { useAuthStore } from '../store/authStore';

const AdminDashboardPage = () => {
  const navigate = useNavigate();
  const user = useAuthStore(state => state.user);
  const logout = useAuthStore(state => state.logout);

  const { data: bookingsData } = useQuery({
    queryKey: ['bookings'],
    queryFn: () => bookingAPI.getAll({ limit: 100 })
  });

  const bookings = bookingsData?.data?.bookings || [];
  const pending = bookings.filter(b => b.status === 'pending').length;
  const confirmed = bookings.filter(b => b.status === 'confirmed').length;
  const cancelled = bookings.filter(b => b.status === 'cancelled').length;

  const handleLogout = () => {
    logout();
    navigate('/admin/login');
  };

  return (
    <div className="min-h-screen bg-gradient-navy">
      {/* Navbar */}
      <nav className="glass sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
          <h1 className="font-display text-2xl font-bold text-gold">Admin Dashboard</h1>
          <div className="flex items-center space-x-4">
            <span className="text-ivory">{user?.username}</span>
            <button
              onClick={handleLogout}
              className="btn-secondary text-sm"
            >
              Logout
            </button>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 py-12">
        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
          <div className="glass p-6 rounded-lg">
            <p className="text-gold font-semibold text-sm mb-2">Total Bookings</p>
            <p className="font-display text-4xl font-bold text-ivory">{bookings.length}</p>
          </div>
          <div className="glass p-6 rounded-lg border-2 border-yellow-500/30">
            <p className="text-yellow-400 font-semibold text-sm mb-2">Pending</p>
            <p className="font-display text-4xl font-bold text-yellow-400">{pending}</p>
          </div>
          <div className="glass p-6 rounded-lg border-2 border-emerald/30">
            <p className="text-emerald font-semibold text-sm mb-2">Confirmed</p>
            <p className="font-display text-4xl font-bold text-emerald">{confirmed}</p>
          </div>
          <div className="glass p-6 rounded-lg border-2 border-red-500/30">
            <p className="text-red-400 font-semibold text-sm mb-2">Cancelled</p>
            <p className="font-display text-4xl font-bold text-red-400">{cancelled}</p>
          </div>
        </div>

        {/* Navigation */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Link to="/admin/bookings" className="glass p-8 rounded-lg hover:gold-glow transition">
            <h3 className="font-display text-2xl font-bold text-gold mb-2">📋 Bookings</h3>
            <p className="text-ivory/70">Manage all booking requests</p>
          </Link>
          <Link to="/admin/inquiries" className="glass p-8 rounded-lg hover:gold-glow transition">
            <h3 className="font-display text-2xl font-bold text-gold mb-2">💬 Inquiries</h3>
            <p className="text-ivory/70">View contact form submissions</p>
          </Link>
          <Link to="/admin/packages" className="glass p-8 rounded-lg hover:gold-glow transition">
            <h3 className="font-display text-2xl font-bold text-gold mb-2">📦 Packages</h3>
            <p className="text-ivory/70">Manage tour packages</p>
          </Link>
        </div>

        {/* Recent Bookings */}
        <div className="mt-12 glass p-8 rounded-lg">
          <h2 className="font-display text-2xl font-bold text-gold mb-6">Recent Bookings</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-gold/20">
                <tr>
                  <th className="pb-3 text-gold">Name</th>
                  <th className="pb-3 text-gold">Destination</th>
                  <th className="pb-3 text-gold">Date</th>
                  <th className="pb-3 text-gold">Status</th>
                </tr>
              </thead>
              <tbody>
                {bookings.slice(0, 5).map((booking, i) => (
                  <tr key={i} className="border-b border-gold/10 hover:bg-navy/20">
                    <td className="py-3 text-ivory">{booking.fullName}</td>
                    <td className="py-3 text-ivory">{booking.destination}</td>
                    <td className="py-3 text-ivory/70">{new Date(booking.travelDate).toLocaleDateString()}</td>
                    <td className="py-3">
                      <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                        booking.status === 'pending' ? 'bg-yellow-500/20 text-yellow-400' :
                        booking.status === 'confirmed' ? 'bg-emerald/20 text-emerald' :
                        'bg-red-500/20 text-red-400'
                      }`}>
                        {booking.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <Link to="/admin/bookings" className="text-gold hover:text-gold/70 mt-4 inline-block">
            View all bookings →
          </Link>
        </div>
      </div>
    </div>
  );
};

export { AdminDashboardPage };
