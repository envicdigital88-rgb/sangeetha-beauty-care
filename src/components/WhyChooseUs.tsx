import React from 'react';
import { motion } from 'framer-motion';
import { Award, UserCheck, Tag, ShieldCheck, Smile } from 'lucide-react';

const features = [
  {
    title: 'Professional Service',
    description:
      'Highly trained stylists and beauty experts dedicated to perfection.',
    icon: Award
  },
  {
    title: 'Personalized Care',
    description:
      'Treatments tailored specifically to your unique needs and preferences.',
    icon: UserCheck
  },
  {
    title: 'Affordable Pricing',
    description:
      'Premium beauty experiences that offer exceptional value for money.',
    icon: Tag
  },
  {
    title: 'Quality Products',
    description:
      'We use only top-tier, safe, and effective products for all our services.',
    icon: ShieldCheck
  },
  {
    title: 'Customer Satisfaction',
    description: 'Your happiness and confidence are our ultimate goals.',
    icon: Smile
  }
];

export function WhyChooseUs() {
  return (
    <section className="py-20 md:py-32 bg-[#110C08] relative overflow-hidden">
      {/* Subtle background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-full h-[300px] bg-[#D4AF37] opacity-[0.02] blur-[100px] pointer-events-none rounded-full"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16 md:mb-24">
          <span className="text-[#D4AF37] font-light tracking-[0.3em] uppercase text-xs md:text-sm mb-5 block">
            The Sangeetha Difference
          </span>
          <h2 className="text-3xl md:text-5xl font-serif text-gray-100 mb-6 tracking-wide">
            Why Choose Us
          </h2>
        </div>

        <div className="relative">
          {/* Decorative connecting line for desktop view */}
          <div className="hidden lg:block absolute top-8 left-[10%] right-[10%] h-[1px] bg-gradient-to-r from-transparent via-[#D4AF37]/30 to-transparent z-0"></div>

          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-12 lg:gap-6">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.8, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
                className="flex flex-col items-center text-center group relative z-10"
              >
                {/* Advanced Diamond Icon Container with Hover Animation */}
                <div className="relative w-16 h-16 mb-8">
                  {/* Rotating Box Background */}
                  <div className="absolute inset-0 bg-[#0A0705] border border-[#D4AF37]/40 rotate-45 transition-all duration-700 ease-out group-hover:rotate-90 group-hover:bg-[#D4AF37] group-hover:shadow-lg group-hover:shadow-[#D4AF37]/20"></div>
                  
                  {/* Icon */}
                  <div className="absolute inset-0 flex items-center justify-center text-[#D4AF37] transition-colors duration-500 group-hover:text-[#110C08]">
                    <feature.icon size={26} strokeWidth={1.5} />
                  </div>
                </div>
                
                <h3 className="text-lg font-serif font-medium text-gray-100 mb-3 tracking-wider transition-colors duration-300 group-hover:text-[#D4AF37]">
                  {feature.title}
                </h3>
                
                <p className="text-gray-400 font-light text-sm leading-relaxed px-2">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}