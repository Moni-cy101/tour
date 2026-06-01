import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

export const ServicesGrid = () => {
  const services = [
    {
      icon: '✈️',
      title: 'International Flights',
      description: 'Direct flights from Pakistan, India & Gulf to Baku',
      link: '/flights'
    },
    {
      icon: '🏔️',
      title: 'National Tours',
      description: 'Explore Azerbaijan\'s stunning landscapes and culture',
      link: '/national-tours'
    },
    {
      icon: '👨‍👩‍👧‍👦',
      title: 'Family Tours',
      description: 'Safe and fun-filled packages for families',
      link: '/family-tours'
    },
    {
      icon: '💼',
      title: 'Business Tours',
      description: 'Corporate travel and conference support',
      link: '/business-tours'
    },
    {
      icon: '📚',
      title: 'Visa Services',
      description: 'Study visas for Europe and Azerbaijan universities',
      link: '/visas'
    },
    {
      icon: '🏢',
      title: 'Business Consultancy',
      description: 'Company registration and market entry support',
      link: '/services'
    }
  ];

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="font-display text-5xl md:text-6xl font-bold text-ivory mb-4">
            Our <span className="text-gold">Services</span>
          </h2>
          <p className="text-xl text-ivory/70 max-w-2xl mx-auto">
            Comprehensive travel and consultancy solutions tailored for your needs
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              viewport={{ once: true }}
              whileHover={{ y: -10 }}
              className="group gold-glow p-8 rounded-lg glass cursor-pointer transform transition-all duration-300 h-full"
            >
              <Link to={service.link} className="block h-full">
                <div className="text-5xl mb-4 group-hover:scale-110 transition-transform">{service.icon}</div>
                <h3 className="font-display text-2xl font-bold text-gold mb-3">{service.title}</h3>
                <p className="text-ivory/80">{service.description}</p>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
