import React from 'react';
import { motion } from 'framer-motion';

const NotFoundPage = () => {
  return (
    <div className="min-h-screen bg-gradient-navy flex flex-col items-center justify-center px-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="text-center"
      >
        <div className="font-display text-9xl font-bold text-gold mb-4">404</div>
        <h1 className="font-display text-5xl font-bold text-ivory mb-4">Page Not Found</h1>
        <p className="text-xl text-ivory/70 mb-8 max-w-md">
          The page you're looking for doesn't exist. Let's get you back on track.
        </p>
        <a href="/" className="btn-primary inline-block">
          Return Home
        </a>
      </motion.div>
    </div>
  );
};

export { NotFoundPage };
