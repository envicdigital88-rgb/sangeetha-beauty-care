import React from 'react';
import { motion } from 'framer-motion';
import {
  Scissors,
  Sparkles,
  Droplets,
  Heart,
  Crown,
  Palette
} from 'lucide-react';

const services = [
  {
    title: 'Hair Styling',
    description:
      'Expert styling for any occasion, from elegant updos to modern blowouts.',
    icon: Sparkles
  },
  {
    title: 'Hair Cutting',
    description:
      'Precision cuts tailored to your face shape, lifestyle, and personal style.',
    icon: Scissors
  },
  {
    title: 'Hair Treatments',
    description:
      'Nourishing treatments to restore shine, strength, and health to your hair.',
    icon: Droplets
  },
  {
    title: 'Beauty Care',
    description:
      'Rejuvenating facials, threading, and skincare services for a glowing complexion.',
    icon: Heart
  },
  {
    title: 'Bridal Styling',
    description:
      'Comprehensive bridal packages to make you look flawless on your special day.',
    icon: Crown
  },
  {
    title: 'Handmade Crafts',
    description:
      'Exquisite, custom-made crafts and accessories crafted with love and precision.',
    icon: Palette
  }
];

export function Services() {
  return (
    <section id="services" className="py-20 md:py-32 bg-[#110C08] relative">
      {/* Subtle top border for section separation */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-[1px] bg-gradient-to-r from-transparent via-[#D4AF37]/20 to-transparent"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16 md:mb-24">
          <span className="text-[#D4AF37] font-light tracking-[0.3em] uppercase text-xs md:text-sm mb-5 block">
            What We Offer
          </span>
          <h2 className="text-3xl md:text-5xl font-serif text-gray-100 mb-6 tracking-wide">
            Our Premium Services
          </h2>
          <p className="text-gray-400 font-light text-base md:text-lg tracking-wide leading-relaxed">
            Indulge in our comprehensive range of beauty treatments and discover
            our unique handmade creations, all delivered with exceptional care.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.8, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="group relative p-8 md:p-10 bg-[#0A0705] border border-[#D4AF37]/10 hover:border-[#D4AF37]/40 transition-all duration-500 hover:-translate-y-2 overflow-hidden"
            >
              {/* Subtle hover glow effect inside the card */}
              <div className="absolute inset-0 bg-gradient-to-br from-[#D4AF37]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

              <div className="relative z-10">
                <div className="w-14 h-14 bg-[#110C08] border border-[#D4AF37]/30 flex items-center justify-center mb-8 text-[#D4AF37] transition-all duration-500 group-hover:bg-[#D4AF37] group-hover:text-[#110C08]">
                  <service.icon size={26} strokeWidth={1.5} />
                </div>
                
                <h3 className="text-xl md:text-2xl font-serif text-gray-100 mb-4 tracking-wider transition-colors duration-300 group-hover:text-[#D4AF37]">
                  {service.title}
                </h3>
                
                <p className="text-gray-400 font-light leading-relaxed text-sm md:text-base">
                  {service.description}
                </p>
              </div>

              {/* Decorative bottom line for luxury touch */}
              <div className="absolute bottom-0 left-0 w-0 h-[2px] bg-[#D4AF37] transition-all duration-500 group-hover:w-full"></div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}