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

      {/* Content - Mobile padding (px-6) and width adjustments added */}
      <div className="relative z-10 text-center px-6 sm:px-8 max-w-4xl mx-auto mt-20 md:mt-16 w-full">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        >
          
          <span className="block text-[#D4AF37] font-light tracking-[0.2em] md:tracking-[0.3em] uppercase text-xs md:text-sm mb-4 md:mb-6">
            Welcome to Sangeetha
          </span>
          
          {/* Adjusted text size and leading for mobile */}
          <h1 className="text-3xl sm:text-4xl md:text-6xl lg:text-7xl font-serif text-gray-100 mb-6 md:mb-8 leading-[1.3] md:leading-[1.2] tracking-wide">
            Elevate Your Beauty, <br className="hidden sm:block" />
            <span className="italic text-[#D4AF37] font-light">
              Embrace Your Elegance
            </span>
          </h1>
          
          {/* Paragraph text size and padding adjusted for mobile */}
          <p className="text-gray-300 text-sm md:text-lg font-light tracking-wide max-w-2xl mx-auto mb-10 md:mb-12 leading-relaxed px-2 md:px-0">
            Premium beauty care, expert hair styling, and exquisite handmade
            crafts tailored for the modern woman.
          </p>

          {/* Buttons properly sized and aligned for mobile */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-8 w-full max-w-[280px] sm:max-w-none mx-auto">
            <a
              href="https://wa.me/94763924293"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto px-6 py-3.5 md:px-10 md:py-4 bg-[#D4AF37] text-[#110C08] text-[0.8rem] md:text-sm tracking-[0.15em] md:tracking-[0.2em] uppercase font-medium transition-all duration-500 hover:bg-[#E5C158] hover:scale-105"
            >
              Book Appointment
            </a>
            <a
              href="https://wa.me/94763924293"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto px-6 py-3.5 md:px-10 md:py-4 bg-transparent border border-[#D4AF37] text-[#D4AF37] text-[0.8rem] md:text-sm tracking-[0.15em] md:tracking-[0.2em] uppercase font-medium transition-all duration-500 hover:bg-[#D4AF37] hover:text-[#110C08]"
            >
              Contact on WhatsApp
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}