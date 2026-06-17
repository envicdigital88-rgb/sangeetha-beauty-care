import React from 'react';
import { motion } from 'framer-motion';

export function Hero() {
  return (
    <section className="relative h-screen min-h-[600px] flex items-center justify-center overflow-hidden bg-[#110C08]">
      {/* Background Image with Dark Luxury Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="/hero.png"
          alt="Elegant beauty salon"
          className="w-full h-full object-cover object-center opacity-50" 
        />
        
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto mt-16">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        >
          
          <span className="block text-[#D4AF37] font-light tracking-[0.3em] uppercase text-xs md:text-sm mb-6">
            Welcome to Sangeetha
          </span>
          
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-serif text-gray-100 mb-8 leading-[1.2] tracking-wide">
            Elevate Your Beauty, <br className="hidden md:block" />
            <span className="italic text-[#D4AF37] font-light">
              Embrace Your Elegance
            </span>
          </h1>
          
          <p className="text-gray-300 text-base md:text-lg font-light tracking-wide max-w-2xl mx-auto mb-12">
            Premium beauty care, expert hair styling, and exquisite handmade
            crafts tailored for the modern woman.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 sm:gap-8">
            <a
              href="https://wa.me/94763924293"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto px-10 py-4 bg-[#D4AF37] text-[#110C08] text-sm tracking-[0.2em] uppercase font-medium transition-all duration-500 hover:bg-[#E5C158] hover:scale-105"
            >
              Book Appointment
            </a>
            <a
              href="https://wa.me/94763924293"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto px-10 py-4 bg-transparent border border-[#D4AF37] text-[#D4AF37] text-sm tracking-[0.2em] uppercase font-medium transition-all duration-500 hover:bg-[#D4AF37] hover:text-[#110C08]"
            >
              Contact on WhatsApp
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}