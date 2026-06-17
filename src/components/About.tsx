import React from 'react';
import { motion } from 'framer-motion';

export function About() {
  return (
    <section id="about" className="py-20 md:py-32 bg-[#0A0705] relative overflow-hidden">
      {/* Subtle luxury background glow effect */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-[#D4AF37] opacity-[0.03] blur-[120px] rounded-full"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[30%] h-[30%] bg-[#D4AF37] opacity-[0.02] blur-[100px] rounded-full"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          {/* Image Side */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="relative"
          >
            <div className="aspect-[4/5] overflow-hidden relative z-10 border border-[#D4AF37]/20 shadow-2xl shadow-black/50 group">
              <img
                src="/about.jpeg"
                alt="Beauty salon interior"
                className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105" 
              />
              {/* Dark overlay to blend with theme */}
              <div className="absolute inset-0 bg-[#110C08]/20 mix-blend-overlay transition-opacity duration-700 group-hover:opacity-0"></div>
            </div>
            
            {/* Decorative background element - animated on hover */}
            <div className="absolute -bottom-6 -left-6 w-full h-full border border-[#D4AF37]/40 z-0 hidden md:block transition-all duration-700 ease-out group-hover:translate-x-2 group-hover:-translate-y-2"></div>
          </motion.div>

          {/* Text Side */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className="text-[#D4AF37] font-light tracking-[0.3em] uppercase text-xs md:text-sm mb-5 block">
              Our Story
            </span>
            <h2 className="text-3xl md:text-5xl font-serif text-gray-100 mb-8 leading-[1.2] tracking-wide">
              A Sanctuary for <br />
              <span className="italic text-[#D4AF37] font-light">
                Beauty & Creativity
              </span>
            </h2>

            <div className="space-y-6 text-gray-300 font-light tracking-wide leading-relaxed text-sm md:text-base">
              <p>
                At Sangeetha Beauty Care & Crafts, we believe that true beauty
                comes from within, but a little pampering goes a long way.
                Established with a passion for aesthetics and personal care, our
                salon offers a premium experience designed exclusively for
                women.
              </p>
              <p>
                With years of experience in the beauty industry, our dedicated
                team provides personalized treatments ranging from expert hair
                styling to rejuvenating beauty care. We take pride in our
                attention to detail, using only high-quality products to ensure
                you leave feeling confident and radiant.
              </p>
              <p>
                Beyond beauty, we celebrate artistry through our unique handmade
                crafts, bringing a touch of elegance and creativity to your
                everyday life. Your satisfaction is our ultimate masterpiece.
              </p>
            </div>

            {/* Founder Signature Section */}
            <div className="mt-12 pt-8 border-t border-[#D4AF37]/10 flex items-center gap-6">
              <div>
                <img
                  src="/signuacher.png"
                  alt="Founder Signature"
                  className="h-12 md:h-14  filter invert drop-shadow-lg" 
                />
              </div>
              <div>
                <p className="font-serif text-xl text-gray-100 tracking-wider">Sangeetha</p>
                <p className="text-[0.65rem] text-[#D4AF37] uppercase tracking-[0.2em] mt-1">
                  Founder & Lead Stylist
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}