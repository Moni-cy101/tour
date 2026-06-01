import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';

const AboutPage = () => {
  return (
    <>
      <Helmet>
        <title>About Us - AzureRoutes Travel</title>
      </Helmet>

      <div className="min-h-screen bg-gradient-navy pt-24 pb-12">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-16"
          >
            <h1 className="font-display text-6xl font-bold text-ivory mb-4">
              About <span className="text-gold">AzureRoutes</span>
            </h1>
            <p className="text-xl text-ivory/70 max-w-2xl mx-auto">
              Connecting dreams to destinations since 2015
            </p>
          </motion.div>

          {/* Company Story */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass p-12 rounded-lg mb-12"
          >
            <h2 className="font-display text-4xl font-bold text-gold mb-6">Our Story</h2>
            <p className="text-lg text-ivory/80 mb-4 leading-relaxed">
              AzureRoutes Travel was founded in 2015 with a simple vision: to create unforgettable travel experiences 
              for clients from Pakistan, India, the Gulf countries, and Europe. Based in Baku, Azerbaijan, we've grown 
              into one of the region's most trusted travel agencies.
            </p>
            <p className="text-lg text-ivory/80 mb-4 leading-relaxed">
              Our team of experienced travel consultants combines deep local knowledge with international expertise 
              to craft personalized itineraries that exceed expectations.
            </p>
            <p className="text-lg text-ivory/80 leading-relaxed">
              Whether you're seeking cultural immersion, adventure, business solutions, or educational pathways, 
              we're committed to making your journey exceptional.
            </p>
          </motion.div>

          {/* Why Choose Us */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-12"
          >
            <h2 className="font-display text-4xl font-bold text-gold mb-8 text-center">Why Choose Us</h2>
            <div className="grid md:grid-cols-2 gap-8">
              {[
                {
                  title: '24/7 Support',
                  description: 'Round-the-clock assistance for all your travel needs'
                },
                {
                  title: 'Expert Team',
                  description: 'Travel consultants with 10+ years of experience'
                },
                {
                  title: 'Competitive Pricing',
                  description: 'Best value packages without compromising quality'
                },
                {
                  title: 'Personalized Service',
                  description: 'Customized itineraries tailored to your preferences'
                },
                {
                  title: 'Visa Expertise',
                  description: 'Specialized assistance for European and Baku visas'
                },
                {
                  title: 'Safety First',
                  description: 'Comprehensive travel insurance and safety protocols'
                }
              ].map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  viewport={{ once: true }}
                  className="glass p-8 rounded-lg"
                >
                  <h3 className="font-display text-2xl font-bold text-gold mb-3">{item.title}</h3>
                  <p className="text-ivory/70">{item.description}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Team */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <h2 className="font-display text-4xl font-bold text-gold mb-8">Our Team</h2>
            <p className="text-lg text-ivory/80 max-w-2xl mx-auto">
              Our diverse team brings together professionals from various backgrounds, all united by a passion 
              for delivering exceptional travel experiences and consultancy services.
            </p>
          </motion.div>
        </div>
      </div>
    </>
  );
};

export { AboutPage };
