import React from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import { contactAPI } from '../services/api';

const AdminInquiriesPage = () => {
  const queryClient = useQueryClient();
  const [filter, setFilter] = React.useState('unread');

  const { data, isLoading } = useQuery({
    queryKey: ['inquiries', filter],
    queryFn: () => contactAPI.getAll({ isRead: filter === 'all' ? undefined : filter === 'unread', limit: 100 })
  });

  const markReadMutation = useMutation({
    mutationFn: contactAPI.markAsRead,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['inquiries'] });
      toast.success('Marked as read');
    }
  });

  const deleteMutation = useMutation({
    mutationFn: contactAPI.delete,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['inquiries'] });
      toast.success('Inquiry deleted');
    }
  });

  const inquiries = data?.data?.contacts || [];

  return (
    <div className="min-h-screen bg-gradient-navy pt-24 pb-12">
      <div className="max-w-7xl mx-auto px-4">
        <Link to="/admin" className="text-gold hover:text-gold/70 mb-4 inline-block">← Back to Dashboard</Link>
        <h1 className="font-display text-4xl font-bold text-ivory mb-8">Contact Inquiries</h1>

        {/* Filters */}
        <div className="glass p-4 rounded-lg mb-8 flex gap-4">
          {['unread', 'read', 'all'].map(f => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-4 py-2 rounded transition ${
                filter === f
                  ? 'bg-gold text-navy'
                  : 'bg-navy/50 text-ivory hover:bg-navy/70'
              }`}
            >
              {f.charAt(0).toUpperCase() + f.slice(1)}
            </button>
          ))}
        </div>

        {/* List */}
        {isLoading ? (
          <div className="glass p-8 rounded-lg h-64 animate-pulse"></div>
        ) : (
          <div className="space-y-4">
            {inquiries.map((inquiry, i) => (
              <div key={i} className="glass p-6 rounded-lg hover:gold-glow transition">
                <div className="flex justify-between items-start mb-4">
                  <div className="flex-1">
                    <h3 className="font-display text-xl font-bold text-gold">{inquiry.name}</h3>
                    <p className="text-ivory/70 text-sm">{inquiry.email}</p>
                    <p className="text-ivory/50 text-xs">{new Date(inquiry.createdAt).toLocaleDateString()}</p>
                  </div>
                  <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                    inquiry.isRead ? 'bg-emerald/20 text-emerald' : 'bg-yellow-500/20 text-yellow-400'
                  }`}>
                    {inquiry.isRead ? 'Read' : 'Unread'}
                  </span>
                </div>

                <div className="mb-4">
                  <p className="text-gold font-semibold text-sm mb-2">{inquiry.subject}</p>
                  <p className="text-ivory/80">{inquiry.message}</p>
                </div>

                <div className="flex gap-2">
                  {!inquiry.isRead && (
                    <button
                      onClick={() => markReadMutation.mutate(inquiry._id)}
                      disabled={markReadMutation.isPending}
                      className="text-gold hover:text-gold/70 text-sm"
                    >
                      Mark as Read
                    </button>
                  )}
                  <button
                    onClick={() => {
                      if (confirm('Delete this inquiry?')) {
                        deleteMutation.mutate(inquiry._id);
                      }
                    }}
                    disabled={deleteMutation.isPending}
                    className="text-red-400 hover:text-red-300 text-sm"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {!isLoading && inquiries.length === 0 && (
          <div className="text-center py-12 text-ivory/70">
            <p>No inquiries found</p>
          </div>
        )}
      </div>
    </div>
  );
};

export { AdminInquiriesPage };
