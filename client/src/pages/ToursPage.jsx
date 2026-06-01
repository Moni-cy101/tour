import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { packageAPI } from '../services/api';

const ToursPage = ({ category = null }) => {
  const { data, isLoading } = useQuery({
    queryKey: ['packages', category],
    queryFn: () => packageAPI.getAll({ category, limit: 100 })
  });

  const packages = data?.data?.packages || [];
  const fallbackImage = 'https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=500&auto=format&fit=crop';

  const pageTitle = category === 'national-tour' ? 'National Tours' :
    category === 'family-tour' ? 'Family Tours' :
    category === 'business-tour' ? 'Business Tours' : 'All Tours';

  return (
    <>
      <Helmet>
        <title>{pageTitle} - AzureRoutes Travel</title>
      </Helmet>

      <div className="min-h-screen bg-gradient-navy pt-24 pb-12">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-12"
          >
            <h1 className="font-display text-6xl font-bold text-ivory mb-4">
              {pageTitle}
            </h1>
            <p className="text-xl text-ivory/70">
              Explore our carefully curated collection of unforgettable experiences
            </p>
          </motion.div>

          {isLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="glass rounded-lg h-96 animate-pulse"></div>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {packages.map((pkg, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                  viewport={{ once: true }}
                  className="group rounded-lg overflow-hidden bg-gradient-navy gold-glow h-full flex flex-col"
                >
                  <div className="relative h-64 overflow-hidden">
                    <img
                      src={(Array.isArray(pkg.images) && pkg.images[0]) || pkg.image || fallbackImage}
                      alt={pkg.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                      loading="lazy"
                      onError={(event) => { event.currentTarget.onerror = null; event.currentTarget.src = fallbackImage; }}
                    />
                    <div className="absolute top-4 right-4 bg-gold text-navy px-3 py-1 rounded-full font-semibold">
                      From ${pkg.priceFrom}
                    </div>
                  </div>

                  <div className="p-6 flex flex-col justify-between flex-1">
                    <div className="flex-1">
                      <h3 className="font-display text-2xl font-bold text-ivory mb-2">{pkg.title}</h3>
                    <p className="text-ivory/70 mb-4 text-sm">{pkg.description}</p>

                    <div className="mb-4">
                      <div className="flex justify-between text-sm text-gold mb-2">
                        <span>⏱ {pkg.duration}</span>
                        <span>★ {pkg.rating || 4.5}</span>
                      </div>
                      <div className="text-sm text-ivory/60">📍 {pkg.destination}</div>
                    </div>

                    {pkg.highlights && pkg.highlights.length > 0 && (
                      <div className="mb-4">
                        <p className="text-xs text-gold font-semibold mb-2">Highlights:</p>
                        <div className="flex flex-wrap gap-2">
                          {pkg.highlights.slice(0, 3).map((h, j) => (
                            <span key={j} className="text-xs bg-gold/20 text-gold px-2 py-1 rounded">
                              {h}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>

                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <Link
                      to={`/contact?destination=${encodeURIComponent(pkg.destination)}&package=${encodeURIComponent(pkg.title)}`}
                      className="btn-primary w-full text-center"
                    >
                      Book Now
                    </Link>
                    <Link
                      to={`/packages/${pkg.id}`}
                      className="btn-secondary w-full text-center"
                    >
                      Learn More
                    </Link>
                  </div>
                </div>
                </motion.div>
              ))}
            </div>
          )}

          {!isLoading && packages.length === 0 && (
            <div className="text-center py-12">
              <p className="text-2xl text-ivory/70">No tours available at the moment.</p>
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export { ToursPage };
