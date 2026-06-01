import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';

const ServicesPage = () => {
  const services = [
    {
      icon: '🏢',
      title: 'Business Consultancy',
      description: 'Expert guidance for company registration, market entry, and business setup in Azerbaijan.',
      features: ['Company Registration', 'Legal Documentation', 'Market Research', 'Banking Setup']
    },
    {
      icon: '🏠',
      title: 'Real Estate Consultancy',
      description: 'Help finding and purchasing residential or commercial properties in Baku.',
      features: ['Property Search', 'Negotiation Support', 'Documentation', 'Investment Guidance']
    },
    {
      icon: '📋',
      title: 'Visa Processing',
      description: 'Complete visa services for study, work, and tourism across Europe and Azerbaijan.',
      features: ['Document Preparation', 'Application Submission', 'Interview Coaching', 'Speed Processing']
    },
    {
      icon: '🚗',
      title: 'Transportation',
      description: 'Airport transfers, city tours, and private transportation throughout Azerbaijan.',
      features: ['Airport Pickup', 'Private Cars', 'Professional Drivers', '24/7 Availability']
    },
    {
      icon: '🏨',
      title: 'Hotel & Accommodation',
      description: 'Curated hotel selections from budget to luxury across Baku and other cities.',
      features: ['Best Rates', 'Flexible Booking', 'Premium Hotels', 'Group Discounts']
    },
    {
      icon: '🍽️',
      title: 'Dining & Experiences',
      description: 'Authentic culinary experiences and cultural activities.',
      features: ['Restaurant Bookings', 'Cooking Classes', 'Cultural Tours', 'Local Experiences']
    }
  ];

  return (
    <>
      <Helmet>
        <title>Services in Baku - AzureRoutes Travel</title>
      </Helmet>

      <div className="min-h-screen bg-gradient-navy pt-24 pb-12">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-12"
          >
            <h1 className="font-display text-6xl font-bold text-ivory mb-4">
              Our <span className="text-gold">Services</span>
            </h1>
            <p className="text-xl text-ivory/70 max-w-2xl mx-auto">
              Complete range of travel and consultancy services in Baku, Azerbaijan
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
            {services.map((service, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                viewport={{ once: true }}
                className="glass p-8 rounded-lg gold-glow hover:scale-105 transition-transform"
              >
                <div className="text-6xl mb-4">{service.icon}</div>
                <h3 className="font-display text-2xl font-bold text-gold mb-3">{service.title}</h3>
                <p className="text-ivory/70 mb-6">{service.description}</p>

                <div className="space-y-2">
                  {service.features.map((feature, j) => (
                    <div key={j} className="flex items-center text-sm text-ivory/80">
                      <span className="text-gold mr-2">✓</span>
                      {feature}
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>

          {/* Why Choose Our Services */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass p-12 rounded-lg mb-12"
          >
            <h2 className="font-display text-4xl font-bold text-gold mb-8">Why Choose Our Services</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div>
                <div className="text-3xl mb-3">👥</div>
                <h3 className="font-semibold text-ivory mb-2">Expert Team</h3>
                <p className="text-sm text-ivory/70">Years of experience in all services</p>
              </div>
              <div>
                <div className="text-3xl mb-3">💰</div>
                <h3 className="font-semibold text-ivory mb-2">Best Rates</h3>
                <p className="text-sm text-ivory/70">Competitive pricing guaranteed</p>
              </div>
              <div>
                <div className="text-3xl mb-3">⏰</div>
                <h3 className="font-semibold text-ivory mb-2">Quick Service</h3>
                <p className="text-sm text-ivory/70">Fast processing and turnaround</p>
              </div>
              <div>
                <div className="text-3xl mb-3">📞</div>
                <h3 className="font-semibold text-ivory mb-2">24/7 Support</h3>
                <p className="text-sm text-ivory/70">Always available for you</p>
              </div>
            </div>
          </motion.div>

          {/* CTA Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <h2 className="font-display text-4xl font-bold text-ivory mb-6">Ready to Get Started?</h2>
            <p className="text-xl text-ivory/70 mb-8 max-w-2xl mx-auto">
              Contact us today to discuss your needs and find the perfect service package for you
            </p>
            <a href="/contact" className="btn-primary inline-block">
              Get in Touch
            </a>
          </motion.div>
        </div>
      </div>
    </>
  );
};

export { ServicesPage };
