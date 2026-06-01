import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';

const FlightsPage = () => {
  const routes = [
    {
      from: 'Lahore/Karachi',
      to: 'Baku',
      duration: '5 hours',
      price: 450,
      airlines: 'Air Astana, FlyDubai',
      benefits: ['Direct flight', 'Visa assistance', 'Hotel matching']
    },
    {
      from: 'Delhi/Mumbai',
      to: 'Baku',
      duration: '6 hours',
      price: 500,
      airlines: 'Air India, Turkish Airlines',
      benefits: ['Hotel included', 'Tour package', 'Airport transfers']
    },
    {
      from: 'Dubai',
      to: 'Baku',
      duration: '2 hours',
      price: 200,
      airlines: 'FlyDubai, Air Arabia',
      benefits: ['Quick getaway', 'Package deals', 'Group discounts']
    },
    {
      from: 'Doha',
      to: 'Baku',
      duration: '2.5 hours',
      price: 250,
      airlines: 'Qatar Airways',
      benefits: ['Premium service', 'Luxury tours', 'VIP treatment']
    },
    {
      from: 'Jeddah',
      to: 'Baku',
      duration: '3.5 hours',
      price: 350,
      airlines: 'Saudia, FlyDubai',
      benefits: ['Umrah + Baku tours', 'Islamic guides', 'Halal meals']
    },
    {
      from: 'Istanbul',
      to: 'Baku',
      duration: '1.5 hours',
      price: 150,
      airlines: 'Turkish Airlines, Air Astana',
      benefits: ['Connect via Istanbul', 'City tours', 'Layover packages']
    }
  ];

  return (
    <>
      <Helmet>
        <title>International Flights - AzureRoutes Travel</title>
      </Helmet>

      <div className="min-h-screen bg-gradient-navy pt-24 pb-12">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-12"
          >
            <h1 className="font-display text-6xl font-bold text-ivory mb-4">
              International <span className="text-gold">Flights</span>
            </h1>
            <p className="text-xl text-ivory/70">
              Direct flights from major cities to Baku with complete tour packages
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {routes.map((route, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                viewport={{ once: true }}
                className="glass p-6 rounded-lg gold-glow flex flex-col justify-between h-full"
              >
                <div className="mb-4">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-ivory font-semibold">{route.from}</span>
                    <span className="text-gold">✈️</span>
                    <span className="text-ivory font-semibold">{route.to}</span>
                  </div>
                  <div className="text-sm text-gold">
                    ⏱ {route.duration} • ${route.price}
                  </div>
                </div>

                <div className="mb-4">
                  <p className="text-xs text-ivory/60 mb-2">Airlines: {route.airlines}</p>
                  <div className="space-y-1">
                    {route.benefits.map((benefit, j) => (
                      <p key={j} className="text-sm text-ivory/70 flex items-center">
                        <span className="mr-2">✓</span> {benefit}
                      </p>
                    ))}
                  </div>
                </div>

                <button className="btn-primary w-full text-sm">
                  Book Flight
                </button>
              </motion.div>
            ))}
          </div>

          {/* Additional Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-16 glass p-12 rounded-lg"
          >
            <h2 className="font-display text-3xl font-bold text-gold mb-6">How It Works</h2>
            <div className="grid md:grid-cols-4 gap-6">
              <div className="text-center">
                <div className="text-4xl mb-3">1️⃣</div>
                <h3 className="font-semibold text-ivory mb-2">Select Route</h3>
                <p className="text-sm text-ivory/70">Choose your departure and arrival cities</p>
              </div>
              <div className="text-center">
                <div className="text-4xl mb-3">2️⃣</div>
                <h3 className="font-semibold text-ivory mb-2">Book Flight</h3>
                <p className="text-sm text-ivory/70">Secure your flight with our team</p>
              </div>
              <div className="text-center">
                <div className="text-4xl mb-3">3️⃣</div>
                <h3 className="font-semibold text-ivory mb-2">Add Services</h3>
                <p className="text-sm text-ivory/70">Hotels, tours, and more</p>
              </div>
              <div className="text-center">
                <div className="text-4xl mb-3">4️⃣</div>
                <h3 className="font-semibold text-ivory mb-2">Enjoy Trip</h3>
                <p className="text-sm text-ivory/70">Experience Azerbaijan</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </>
  );
};

export { FlightsPage };
