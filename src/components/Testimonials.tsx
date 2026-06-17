import React from 'react';
import { motion } from 'framer-motion';
import { Star } from 'lucide-react';

const testimonials = [
  {
    name: 'Priyanka D.',
    review:
      'Absolutely loved my bridal hair styling! The team at Sangeetha made me feel like a queen on my special day. Highly recommend their services.',
    rating: 5
  },
  {
    name: 'Nethmi S.',
    review:
      'The best facial I have ever had. The ambiance is so relaxing, and the staff is incredibly professional and sweet. Will definitely be coming back.',
    rating: 5
  },
  {
    name: 'Kavindi M.',
    review:
      "I bought some handmade crafts for a friend's birthday, and they were stunning. The attention to detail is unmatched. Great salon and great artistry!",
    rating: 5
  }
];

export function Testimonials() {
  return (
    <section id="testimonials" className="py-20 md:py-32 bg-[#0A0705] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16 md:mb-24">
          <span className="text-[#D4AF37] font-light tracking-[0.3em] uppercase text-xs md:text-sm mb-5 block">
            Client Stories
          </span>
          <h2 className="text-3xl md:text-5xl font-serif text-gray-100 tracking-wide">
            What Our Clients Say
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.8, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="bg-[#110C08] border border-[#D4AF37]/10 p-10 relative group hover:border-[#D4AF37]/40 transition-all duration-500 hover:-translate-y-2 flex flex-col h-full"
            >
              {/* Luxury Background Quote Mark */}
              <div className="absolute -top-6 right-2 text-[#D4AF37]/5 font-serif text-[10rem] leading-none select-none transition-all duration-700 group-hover:scale-110 group-hover:text-[#D4AF37]/10">
                "
              </div>
              
              {/* Subtle top border highlight on hover */}
              <div className="absolute top-0 left-0 w-0 h-[2px] bg-[#D4AF37] transition-all duration-700 ease-out group-hover:w-full"></div>

              <div className="flex space-x-1 mb-8 relative z-10">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} size={16} className="fill-[#D4AF37] text-[#D4AF37]" />
                ))}
              </div>
              
              <p className="text-gray-300 font-light italic mb-10 relative z-10 leading-relaxed text-sm md:text-base tracking-wide flex-grow">
                "{testimonial.review}"
              </p>
              
              <div className="flex items-center relative z-10 mt-auto pt-6 border-t border-[#D4AF37]/10">
                <div className="w-12 h-12 bg-[#0A0705] border border-[#D4AF37]/30 flex items-center justify-center text-[#D4AF37] font-serif text-xl mr-4 group-hover:bg-[#D4AF37] group-hover:text-[#110C08] transition-colors duration-500">
                  {testimonial.name.charAt(0)}
                </div>
                <div>
                  <h4 className="font-medium text-gray-100 tracking-wider text-sm md:text-base uppercase">
                    {testimonial.name}
                  </h4>
                  <p className="text-[0.65rem] text-[#D4AF37] font-light tracking-[0.2em] mt-1 uppercase">
                    Client
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}