import React, { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'About', href: '#about' },
    { name: 'Services', href: '#services' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'Testimonials', href: '#testimonials' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-in-out ${
        isScrolled
          ? 'bg-[#110C08]/80 backdrop-blur-md shadow-lg py-4 border-b border-[#D4AF37]/30'
          : 'bg-gradient-to-b from-black/60 to-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          {/* Logo Section */}
          <a href="#" className="flex items-center flex-col z-50 group">
            <img
              src="/Sangeetha_BCC_(1).png"
              alt="Sangeetha Beauty Care & Crafts"
              className={`transition-all duration-500 object-contain ${
                isScrolled ? 'h-12 md:h-14 mb-1' : 'h-16 md:h-20 mb-2'
              } group-hover:scale-105`}
            />
            <span
              className={`font-serif text-xl md:text-2xl font-bold tracking-[0.2em] transition-colors duration-300 ${
                isScrolled ? 'text-[#D4AF37]' : 'text-[#E5C158]'
              }`}
            >
              SANGEETHA
            </span>
            <span
              className={`text-[0.55rem] md:text-[0.65rem] tracking-[0.3em] uppercase font-light transition-colors duration-300 ${
                isScrolled ? 'text-gray-300' : 'text-gray-200'
              }`}
            >
              Beauty Care & Crafts
            </span>
          </a>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center space-x-10">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="relative text-sm font-light tracking-widest text-gray-200 hover:text-[#D4AF37] transition-colors duration-300 group"
              >
                {link.name}
                {/* Modern Luxury Underline Hover Effect */}
                <span className="absolute -bottom-1.5 left-0 w-0 h-[1px] bg-[#D4AF37] transition-all duration-300 group-hover:w-full"></span>
              </a>
            ))}
            <a
              href="https://wa.me/94763924293"
              target="_blank"
              rel="noopener noreferrer"
              className="relative overflow-hidden px-8 py-2.5 rounded-none border border-[#D4AF37] text-[#D4AF37] text-sm font-light tracking-widest transition-all duration-500 hover:bg-[#D4AF37] hover:text-[#110C08] group"
            >
              <span className="relative z-10">BOOK APPOINTMENT</span>
            </a>
          </nav>

          {/* Mobile Menu Toggle */}
          <button
            className="md:hidden z-50 p-2 text-[#D4AF37] hover:text-[#E5C158] transition-colors"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? <X size={28} strokeWidth={1.5} /> : <Menu size={28} strokeWidth={1.5} />}
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="absolute top-0 left-0 right-0 h-screen bg-[#110C08]/95 backdrop-blur-xl md:hidden border-b border-[#D4AF37]/20 pt-32 pb-8 px-4"
          >
            <div className="flex flex-col space-y-8 items-center h-full">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-xl font-serif tracking-[0.15em] text-gray-200 hover:text-[#D4AF37] transition-colors"
                >
                  {link.name}
                </a>
              ))}
              <div className="pt-8 w-full flex justify-center">
                <a
                  href="https://wa.me/94763924293"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="w-full max-w-[250px] text-center px-6 py-4 border border-[#D4AF37] text-[#D4AF37] font-light tracking-widest hover:bg-[#D4AF37] hover:text-[#110C08] transition-all duration-500"
                >
                  BOOK APPOINTMENT
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}