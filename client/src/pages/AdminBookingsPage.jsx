import React, { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import { bookingAPI } from '../services/api';

const AdminBookingsPage = () => {
  const queryClient = useQueryClient();
  const [statusFilter, setStatusFilter] = useState('all');

  const { data, isLoading } = useQuery({
    queryKey: ['bookings', statusFilter],
    queryFn: () => bookingAPI.getAll({ status: statusFilter === 'all' ? undefined : statusFilter, limit: 100 })
  });

  const updateMutation = useMutation({
    mutationFn: ({ id, status }) => bookingAPI.update(id, { status }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['bookings'] });
      toast.success('Booking updated');
    }
  });

  const deleteMutation = useMutation({
    mutationFn: bookingAPI.delete,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['bookings'] });
      toast.success('Booking deleted');
    }
  });

  const bookings = data?.data?.bookings || [];

  const handleStatusChange = (id, status) => {
    updateMutation.mutate({ id, status });
  };

  const handleDelete = (id) => {
    if (confirm('Are you sure you want to delete this booking?')) {
      deleteMutation.mutate(id);
    }
  };

  const downloadCSV = () => {
    const headers = ['Name', 'Email', 'Phone', 'Destination', 'Travel Date', 'Travelers', 'Status', 'Created'];
    const rows = bookings.map(b => [
      b.fullName,
      b.email,
      b.phone,
      b.destination,
      new Date(b.travelDate).toLocaleDateString(),
      b.travelers,
      b.status,
      new Date(b.createdAt).toLocaleDateString()
    ]);

    let csv = headers.join(',') + '\n';
    rows.forEach(row => {
      csv += row.map(cell => `"${cell}"`).join(',') + '\n';
    });

    const link = document.createElement('a');
    link.href = 'data:text/csv;charset=utf-8,' + encodeURIComponent(csv);
    link.download = `bookings-${new Date().toISOString().split('T')[0]}.csv`;
    link.click();
  };

  return (
    <div className="min-h-screen bg-gradient-navy pt-24 pb-12">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex justify-between items-center mb-8">
          <div>
            <Link to="/admin" className="text-gold hover:text-gold/70 mb-4 inline-block">← Back to Dashboard</Link>
            <h1 className="font-display text-4xl font-bold text-ivory">Bookings Management</h1>
          </div>
          <button onClick={downloadCSV} className="btn-primary">
            📥 Export to CSV
          </button>
        </div>

        {/* Filters */}
        <div className="glass p-4 rounded-lg mb-8 flex gap-4">
          {['all', 'pending', 'confirmed', 'cancelled'].map(status => (
            <button
              key={status}
              onClick={() => setStatusFilter(status)}
              className={`px-4 py-2 rounded transition ${
                statusFilter === status
                  ? 'bg-gold text-navy'
                  : 'bg-navy/50 text-ivory hover:bg-navy/70'
              }`}
            >
              {status.charAt(0).toUpperCase() + status.slice(1)}
            </button>
          ))}
        </div>

        {/* Table */}
        {isLoading ? (
          <div className="glass p-8 rounded-lg h-64 animate-pulse"></div>
        ) : (
          <div className="glass rounded-lg overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-navy/50 border-b border-gold/20">
                  <tr>
                    <th className="px-6 py-3 text-left text-gold font-semibold">Name</th>
                    <th className="px-6 py-3 text-left text-gold font-semibold">Email</th>
                    <th className="px-6 py-3 text-left text-gold font-semibold">Destination</th>
                    <th className="px-6 py-3 text-left text-gold font-semibold">Travel Date</th>
                    <th className="px-6 py-3 text-left text-gold font-semibold">Status</th>
                    <th className="px-6 py-3 text-left text-gold font-semibold">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {bookings.map((booking, i) => (
                    <tr key={i} className="border-b border-gold/10 hover:bg-navy/30">
                      <td className="px-6 py-3 text-ivory">{booking.fullName}</td>
                      <td className="px-6 py-3 text-ivory/70 text-xs break-all">{booking.email}</td>
                      <td className="px-6 py-3 text-ivory">{booking.destination}</td>
                      <td className="px-6 py-3 text-ivory">{new Date(booking.travelDate).toLocaleDateString()}</td>
                      <td className="px-6 py-3">
                        <select
                          value={booking.status}
                          onChange={(e) => handleStatusChange(booking._id, e.target.value)}
                          className={`px-3 py-1 rounded text-xs font-semibold bg-navy/50 border border-gold/30 text-ivory focus:outline-none ${
                            booking.status === 'pending' ? 'bg-yellow-500/10' :
                            booking.status === 'confirmed' ? 'bg-emerald/10' :
                            'bg-red-500/10'
                          }`}
                          disabled={updateMutation.isPending}
                        >
                          <option value="pending">Pending</option>
                          <option value="confirmed">Confirmed</option>
                          <option value="cancelled">Cancelled</option>
                        </select>
                      </td>
                      <td className="px-6 py-3">
                        <button
                          onClick={() => handleDelete(booking._id)}
                          disabled={deleteMutation.isPending}
                          className="text-red-400 hover:text-red-300 text-xs"
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {!isLoading && bookings.length === 0 && (
          <div className="text-center py-12 text-ivory/70">
            <p>No bookings found</p>
          </div>
        )}
      </div>
    </div>
  );
};

export { AdminBookingsPage };
