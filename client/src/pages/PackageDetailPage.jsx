import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { useQuery } from '@tanstack/react-query';
import { packageAPI } from '../services/api';

const PackageDetailPage = () => {
  const { id } = useParams();
  const fallbackImage = 'https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=800&auto=format&fit=crop';

  const { data, isLoading, isError } = useQuery({
    queryKey: ['package', id],
    queryFn: () => packageAPI.getById(id),
    enabled: !!id
  });

  const pkg = data?.data?.package;

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-navy pt-24 pb-12">
        <div className="max-w-6xl mx-auto px-4">
          <div className="h-96 bg-gradient-navy rounded-lg animate-pulse" />
        </div>
      </div>
    );
  }

  if (isError || !pkg) {
    return (
      <div className="min-h-screen bg-gradient-navy pt-24 pb-12">
        <div className="max-w-4xl mx-auto px-4 text-center py-28">
          <h1 className="font-display text-5xl font-bold text-ivory mb-4">Package not found</h1>
          <p className="text-ivory/70 mb-8">The tour you requested could not be loaded. Please browse our available packages.</p>
          <Link to="/national-tours" className="btn-primary">Browse National Tours</Link>
        </div>
      </div>
    );
  }

  return (
    <>
      <Helmet>
        <title>{pkg.title} - AzureRoutes Travel</title>
      </Helmet>

      <div className="min-h-screen bg-gradient-navy pt-24 pb-12">
        <div className="max-w-6xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="grid gap-8 lg:grid-cols-[1.3fr_0.7fr] items-start"
          >
            <div className="rounded-3xl overflow-hidden bg-gradient-navy gold-glow shadow-2xl">
              <img
                src={(Array.isArray(pkg.images) && pkg.images[0]) || pkg.image || fallbackImage}
                alt={pkg.title}
                onError={(event) => { event.currentTarget.onerror = null; event.currentTarget.src = fallbackImage; }}
                className="w-full h-[520px] object-cover"
              />
            </div>

            <div className="glass p-8 rounded-3xl flex flex-col gap-6">
              <div>
                <p className="text-sm uppercase tracking-[0.3em] text-gold mb-3">{pkg.category.replace('-', ' ')}</p>
                <h1 className="font-display text-5xl font-bold text-ivory mb-4">{pkg.title}</h1>
                <p className="text-ivory/70 text-lg leading-8">{pkg.description}</p>
              </div>

              <div className="grid grid-cols-2 gap-4 text-sm text-ivory/70">
                <div className="rounded-2xl bg-navy/80 p-5">
                  <p className="text-gold font-semibold mb-2">Duration</p>
                  <p>{pkg.duration}</p>
                </div>
                <div className="rounded-2xl bg-navy/80 p-5">
                  <p className="text-gold font-semibold mb-2">Destination</p>
                  <p>{pkg.destination}</p>
                </div>
                <div className="rounded-2xl bg-navy/80 p-5">
                  <p className="text-gold font-semibold mb-2">Starting From</p>
                  <p>${pkg.priceFrom}</p>
                </div>
                <div className="rounded-2xl bg-navy/80 p-5">
                  <p className="text-gold font-semibold mb-2">Rating</p>
                  <p>★ {pkg.rating || 4.5}</p>
                </div>
              </div>

              {pkg.highlights?.length > 0 && (
                <div className="rounded-3xl bg-[#08131f]/80 p-6">
                  <h2 className="text-xl font-semibold text-gold mb-4">Highlights</h2>
                  <div className="grid gap-3 sm:grid-cols-2">
                    {pkg.highlights.map((highlight, index) => (
                      <div key={index} className="rounded-2xl border border-gold/10 bg-navy/80 p-4 text-ivory">
                        {highlight}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {pkg.includes?.length > 0 && (
                <div className="rounded-3xl bg-[#08131f]/80 p-6">
                  <h2 className="text-xl font-semibold text-gold mb-4">Includes</h2>
                  <ul className="grid gap-2 text-ivory/80">
                    {pkg.includes.map((item, index) => (
                      <li key={index} className="flex items-center gap-3">
                        <span className="text-gold">•</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Link
                  to={`/contact?destination=${encodeURIComponent(pkg.destination)}&package=${encodeURIComponent(pkg.title)}`}
                  className="btn-primary w-full text-center"
                >
                  Book Now
                </Link>
                <Link
                  to="/national-tours"
                  className="btn-secondary w-full text-center"
                >
                  Back to Tours
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </>
  );
};

export { PackageDetailPage };