import React, { useEffect, useState } from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { useMutation } from '@tanstack/react-query';
import { useSearchParams } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import toast from 'react-hot-toast';
import { bookingAPI } from '../services/api';

const bookingSchema = z.object({
  fullName: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Invalid email'),
  phone: z.string().min(10, 'Invalid phone number'),
  nationality: z.string().min(2, 'Select nationality'),
  destination: z.string().min(2, 'Select destination'),
  travelDate: z.string().refine(d => new Date(d) > new Date(), 'Travel date must be in future'),
  travelers: z.coerce.number().min(1, 'At least 1 traveler'),
  specialRequests: z.string().optional()
});

const ContactPage = () => {
    const [searchParams] = useSearchParams();
  const { register, handleSubmit, formState: { errors }, reset } = useForm({
    resolver: zodResolver(bookingSchema)
  });

  useEffect(() => {
    const destination = searchParams.get('destination');
    const packageName = searchParams.get('package');
    if (destination || packageName) {
      reset({
        destination: destination || '',
        specialRequests: packageName ? `I am interested in the package: ${packageName}` : ''
      });
    }
  }, [reset, searchParams]);

  const mutation = useMutation({
    mutationFn: bookingAPI.create,
    onSuccess: () => {
      toast.success('Booking submitted successfully! We will contact you soon.');
      reset();
    },
    onError: () => {
      toast.error('Failed to submit booking. Please try again.');
    }
  });

  const onSubmit = (data) => {
    mutation.mutate(data);
  };

  return (
    <>
      <Helmet>
        <title>Contact & Booking - AzureRoutes Travel</title>
      </Helmet>

      <div className="min-h-screen bg-gradient-navy pt-24 pb-12">
        <div className="max-w-4xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-12"
          >
            <h1 className="font-display text-6xl font-bold text-ivory mb-4">
              Book Your <span className="text-gold">Journey</span>
            </h1>
            <p className="text-xl text-ivory/70">
              Fill out the form below and our team will contact you with personalized options
            </p>
          </motion.div>

          <motion.form
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            onSubmit={handleSubmit(onSubmit)}
            className="glass p-8 md:p-12 rounded-lg space-y-6"
          >
            {/* Full Name & Email */}
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-gold font-semibold mb-2">Full Name *</label>
                <input
                  {...register('fullName')}
                  placeholder="Your full name"
                  className="w-full bg-navy/50 border border-gold/30 rounded px-4 py-3 text-ivory focus:outline-none focus:border-gold"
                />
                {errors.fullName && <p className="text-red-400 text-sm mt-1">{errors.fullName.message}</p>}
              </div>
              <div>
                <label className="block text-gold font-semibold mb-2">Email *</label>
                <input
                  {...register('email')}
                  type="email"
                  placeholder="your@email.com"
                  className="w-full bg-navy/50 border border-gold/30 rounded px-4 py-3 text-ivory focus:outline-none focus:border-gold"
                />
                {errors.email && <p className="text-red-400 text-sm mt-1">{errors.email.message}</p>}
              </div>
            </div>

            {/* Phone & Nationality */}
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-gold font-semibold mb-2">Phone *</label>
                <input
                  {...register('phone')}
                  placeholder="+92 300 1234567"
                  className="w-full bg-navy/50 border border-gold/30 rounded px-4 py-3 text-ivory focus:outline-none focus:border-gold"
                />
                {errors.phone && <p className="text-red-400 text-sm mt-1">{errors.phone.message}</p>}
              </div>
              <div>
                <label className="block text-gold font-semibold mb-2">Nationality *</label>
                <select
                  {...register('nationality')}
                  className="w-full bg-navy/50 border border-gold/30 rounded px-4 py-3 text-ivory focus:outline-none focus:border-gold"
                >
                  <option value="">Select nationality</option>
                  <option value="Pakistan">Pakistan</option>
                  <option value="India">India</option>
                  <option value="Saudi Arabia">Saudi Arabia</option>
                  <option value="UAE">UAE</option>
                  <option value="Qatar">Qatar</option>
                  <option value="Germany">Germany</option>
                  <option value="Other">Other</option>
                </select>
                {errors.nationality && <p className="text-red-400 text-sm mt-1">{errors.nationality.message}</p>}
              </div>
            </div>

            {/* Destination & Travel Date */}
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-gold font-semibold mb-2">Destination *</label>
                <select
                  {...register('destination')}
                  className="w-full bg-navy/50 border border-gold/30 rounded px-4 py-3 text-ivory focus:outline-none focus:border-gold"
                >
                  <option value="">Select destination</option>
                  <option value="Baku">Baku</option>
                  <option value="Qabala">Qabala</option>
                  <option value="Quba">Quba</option>
                  <option value="Shahdag">Shahdag</option>
                  <option value="Sheki">Sheki</option>
                  <option value="Dubai">Dubai</option>
                  <option value="Europe">Europe</option>
                </select>
                {errors.destination && <p className="text-red-400 text-sm mt-1">{errors.destination.message}</p>}
              </div>
              <div>
                <label className="block text-gold font-semibold mb-2">Travel Date *</label>
                <input
                  {...register('travelDate')}
                  type="date"
                  className="w-full bg-navy/50 border border-gold/30 rounded px-4 py-3 text-ivory focus:outline-none focus:border-gold"
                />
                {errors.travelDate && <p className="text-red-400 text-sm mt-1">{errors.travelDate.message}</p>}
              </div>
            </div>

            {/* Number of Travelers */}
            <div>
              <label className="block text-gold font-semibold mb-2">Number of Travelers *</label>
              <select
                {...register('travelers')}
                className="w-full bg-navy/50 border border-gold/30 rounded px-4 py-3 text-ivory focus:outline-none focus:border-gold"
              >
                <option value="">Select</option>
                <option value="1">1 Traveler</option>
                <option value="2">2 Travelers</option>
                <option value="3">3 Travelers</option>
                <option value="4">4 Travelers</option>
                <option value="5">5+ Travelers</option>
              </select>
              {errors.travelers && <p className="text-red-400 text-sm mt-1">{errors.travelers.message}</p>}
            </div>

            {/* Special Requests */}
            <div>
              <label className="block text-gold font-semibold mb-2">Special Requests</label>
              <textarea
                {...register('specialRequests')}
                placeholder="Any special requirements or preferences..."
                className="w-full bg-navy/50 border border-gold/30 rounded px-4 py-3 text-ivory focus:outline-none focus:border-gold h-24 resize-none"
              />
            </div>

            {/* Submit Button */}
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              type="submit"
              disabled={mutation.isPending}
              className="w-full btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {mutation.isPending ? 'Submitting...' : 'Submit Booking Request'}
            </motion.button>
          </motion.form>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="grid md:grid-cols-3 gap-6 mt-12"
          >
            <div className="text-center">
              <div className="text-4xl mb-3">📍</div>
              <h3 className="font-display text-xl font-bold text-gold mb-2">Location</h3>
              <p className="text-ivory/70">Baku, Azerbaijan</p>
            </div>
            <div className="text-center">
              <div className="text-4xl mb-3">📞</div>
              <h3 className="font-display text-xl font-bold text-gold mb-2">WhatsApp</h3>
              <a href="https://wa.me/994501234567" className="text-gold hover:text-emerald">+994 50 123 4567</a>
            </div>
            <div className="text-center">
              <div className="text-4xl mb-3">✉️</div>
              <h3 className="font-display text-xl font-bold text-gold mb-2">Email</h3>
              <a href="mailto:info@azureroutes.com" className="text-gold hover:text-emerald">info@azureroutes.com</a>
            </div>
          </motion.div>
        </div>
      </div>
    </>
  );
};

export { ContactPage };
