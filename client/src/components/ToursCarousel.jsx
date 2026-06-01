import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useQuery } from '@tanstack/react-query';
import { packageAPI } from '../services/api';

export const ToursCarousel = () => {
  const { data, isLoading } = useQuery({
    queryKey: ['featuredPackages'],
    queryFn: () => packageAPI.getAll({ limit: 6 })
  });

  const packages = data?.data?.packages || [];

  if (isLoading) {
    return (
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="h-64 bg-gradient-navy rounded-lg animate-pulse"></div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="font-display text-5xl md:text-6xl font-bold text-ivory mb-4">
            Featured <span className="text-gold">Tours</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {packages.slice(0, 6).map((pkg, i) => {
            const fallbackImage = 'https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=500&auto=format&fit=crop';
            const imageSrc = (Array.isArray(pkg.images) && pkg.images[0]) || pkg.image || fallbackImage;

            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                viewport={{ once: true }}
                className="group rounded-lg overflow-hidden bg-gradient-navy gold-glow hover:shadow-2xl transition-all"
              >
                {/* Image */}
                <div className="relative h-64 overflow-hidden">
                  <motion.img
                    src={imageSrc}
                    alt={pkg.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                    loading="lazy"
                    whileHover={{ scale: 1.05 }}
                    onError={(event) => { event.currentTarget.onerror = null; event.currentTarget.src = fallbackImage; }}
                  />
                  <div className="absolute top-4 right-4 bg-gold text-navy px-3 py-1 rounded-full font-semibold text-sm">
                    ${pkg.priceFrom}
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 flex flex-col justify-between flex-1">
                  <div className="flex justify-between items-start mb-3">
                    <h3 className="font-display text-2xl font-bold text-ivory flex-1">{pkg.title}</h3>
                    <div className="flex items-center space-x-1 ml-2">
                      <span className="text-gold">★</span>
                      <span className="text-gold font-semibold">{pkg.rating || 4.5}</span>
                    </div>
                  </div>

                  <p className="text-ivory/70 mb-4 text-sm">{pkg.description}</p>

                  <div className="flex items-center space-x-4 mb-4 text-sm text-gold">
                    <span>⏱ {pkg.duration}</span>
                    <span>📍 {pkg.destination}</span>
                  </div>

                  <Link to={`/packages/${pkg.id}`} className="btn-secondary w-full text-center">
                    View Details
                  </Link>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
