import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

export const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isToursOpen, setIsToursOpen] = useState(false);
  const toursRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        isScrolled ? 'glass' : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-gold rounded-full flex items-center justify-center">
              <span className="text-navy font-bold text-xl">A</span>
            </div>
            <span className="font-display text-xl font-bold text-gold hidden sm:inline">
              AzureRoutes
            </span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden lg:flex items-center space-x-8">
            <Link to="/" className="text-ivory hover:text-gold transition">Home</Link>
            <Link to="/flights" className="text-ivory hover:text-gold transition">Flights</Link>

            {/* Tours dropdown - accessible via mouse & keyboard */}
            <div
              className="relative"
              onMouseEnter={() => setIsToursOpen(true)}
              onMouseLeave={() => setIsToursOpen(false)}
              ref={toursRef}
            >
              <button
                aria-haspopup="menu"
                aria-expanded={isToursOpen}
                onClick={() => setIsToursOpen(v => !v)}
                onKeyDown={(e) => { if (e.key === 'Escape') setIsToursOpen(false); }}
                className="text-ivory hover:text-gold transition flex items-center gap-2"
              >
                Tours
                <svg className="w-3 h-3" viewBox="0 0 20 20" fill="currentColor"><path d="M5.23 7.21a.75.75 0 011.06-.02L10 10.67l3.71-3.48a.75.75 0 111.04 1.08l-4.25 4a.75.75 0 01-1.04 0l-4.25-4a.75.75 0 01-.02-1.06z"/></svg>
              </button>

              <div
                role="menu"
                aria-label="Tours"
                className={`absolute left-0 mt-2 w-48 bg-navy/90 border border-gold/20 rounded shadow-lg z-50 transform transition-all duration-150 ${isToursOpen ? 'opacity-100 pointer-events-auto translate-y-0' : 'opacity-0 pointer-events-none -translate-y-1'}`}
              >
                <Link to="/national-tours" className="block px-4 py-2 text-ivory hover:bg-gold/5">National Tours</Link>
                <Link to="/family-tours" className="block px-4 py-2 text-ivory hover:bg-gold/5">Family Deals</Link>
                <Link to="/business-tours" className="block px-4 py-2 text-ivory hover:bg-gold/5">Business Tours</Link>
                <Link to="/umrah" className="block px-4 py-2 text-ivory hover:bg-gold/5">Umrah Packages</Link>
              </div>
            </div>

            <Link to="/visas" className="text-ivory hover:text-gold transition">Visas</Link>
            <Link to="/about" className="text-ivory hover:text-gold transition">About</Link>
            <Link to="/contact" className="text-ivory hover:text-gold transition">Contact</Link>
          </div>

          {/* CTA Button */}
          <div className="hidden lg:flex items-center space-x-4">
            <Link to="/contact" className="btn-primary">
              Book Now
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="lg:hidden text-gold"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="lg:hidden pb-4 space-y-2"
          >
            <Link to="/" className="block text-ivory hover:text-gold py-2">Home</Link>
            <Link to="/flights" className="block text-ivory hover:text-gold py-2">Flights</Link>
            <div className="border-b border-gold/10 pb-2">
              <Link to="/national-tours" className="block text-ivory hover:text-gold py-2">National Tours</Link>
              <Link to="/family-tours" className="block text-ivory hover:text-gold py-2">Family Deals</Link>
              <Link to="/business-tours" className="block text-ivory hover:text-gold py-2">Business Tours</Link>
              <Link to="/umrah" className="block text-ivory hover:text-gold py-2">Umrah Packages</Link>
            </div>
            <Link to="/visas" className="block text-ivory hover:text-gold py-2">Visas</Link>
            <Link to="/about" className="block text-ivory hover:text-gold py-2">About</Link>
            <Link to="/contact" className="block text-ivory hover:text-gold py-2">Contact</Link>
            <Link to="/contact" className="block btn-primary w-full text-center mt-4">
              Book Now
            </Link>
          </motion.div>
        )}
      </div>
    </nav>
  );
};
