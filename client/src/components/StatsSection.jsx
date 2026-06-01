import React from 'react';
import { motion } from 'framer-motion';

export const StatsSection = () => {
  const stats = [
    { number: '500+', label: 'Happy Clients', icon: '😊' },
    { number: '50+', label: 'Destinations', icon: '🌍' },
    { number: '1000+', label: 'Tours Completed', icon: '✅' },
    { number: '10+', label: 'Years Experience', icon: '⭐' }
  ];

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-navy">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.5 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              viewport={{ once: true }}
              className="text-center"
            >
              <div className="text-6xl mb-4">{stat.icon}</div>
              <div className="font-display text-5xl font-bold text-gold mb-2">
                <motion.span
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  transition={{ delay: i * 0.1 + 0.2, duration: 0.5 }}
                  viewport={{ once: true }}
                >
                  {stat.number}
                </motion.span>
              </div>
              <p className="text-xl text-ivory/70">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
