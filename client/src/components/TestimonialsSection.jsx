import React, { useState } from 'react';
import { motion } from 'framer-motion';

export const TestimonialsSection = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const testimonials = [
    {
      name: 'Ahmed Hassan',
      country: 'Pakistan 🇵🇰',
      text: 'Amazing experience! The entire trip was perfectly organized. The team was professional and attentive to every detail.',
      rating: 5
    },
    {
      name: 'Priya Sharma',
      country: 'India 🇮🇳',
      text: 'Best travel agency I\'ve worked with. They made my family trip to Baku unforgettable. Highly recommended!',
      rating: 5
    },
    {
      name: 'Mohammed Al-Rashid',
      country: 'UAE 🇦🇪',
      text: 'Professional, reliable, and excellent customer service. Will definitely book with them again.',
      rating: 5
    },
    {
      name: 'Sofia Elena',
      country: 'Germany 🇩🇪',
      text: 'Exceptional visa assistance and tour planning. They helped me navigate every step of the process.',
      rating: 5
    }
  ];

  const next = () => setCurrentIndex((currentIndex + 1) % testimonials.length);
  const prev = () => setCurrentIndex((currentIndex - 1 + testimonials.length) % testimonials.length);

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-navy">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="font-display text-5xl md:text-6xl font-bold text-ivory mb-4">
            Client <span className="text-gold">Testimonials</span>
          </h2>
        </motion.div>

        <div className="relative">
          <motion.div
            key={currentIndex}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="glass p-12 rounded-lg text-center"
          >
            {/* Stars */}
            <div className="flex justify-center gap-1 mb-4">
              {[...Array(testimonials[currentIndex].rating)].map((_, i) => (
                <span key={i} className="text-2xl text-gold">★</span>
              ))}
            </div>

            {/* Testimonial Text */}
            <p className="text-xl text-ivory mb-6 italic">
              "{testimonials[currentIndex].text}"
            </p>

            {/* Author */}
            <h3 className="font-display text-2xl font-bold text-gold mb-1">
              {testimonials[currentIndex].name}
            </h3>
            <p className="text-ivory/70">{testimonials[currentIndex].country}</p>
          </motion.div>

          {/* Navigation */}
          <div className="flex justify-center gap-4 mt-8">
            <button
              onClick={prev}
              className="p-3 rounded-full border-2 border-gold text-gold hover:bg-gold hover:text-navy transition"
              aria-label="Previous testimonial"
            >
              ←
            </button>
            <div className="flex gap-2 items-center">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrentIndex(i)}
                  className={`w-3 h-3 rounded-full transition ${
                    i === currentIndex ? 'bg-gold' : 'bg-gold/30'
                  }`}
                  aria-label={`Go to testimonial ${i + 1}`}
                />
              ))}
            </div>
            <button
              onClick={next}
              className="p-3 rounded-full border-2 border-gold text-gold hover:bg-gold hover:text-navy transition"
              aria-label="Next testimonial"
            >
              →
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
