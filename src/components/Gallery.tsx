import React from 'react';
import { motion } from 'framer-motion';

const images = [
  {
    url: '/5.jpeg',
    title: 'Bridal Makeup',
    span: 'col-span-1 md:col-span-2 row-span-2'
  },
  {
    url: '/hair styling.jpeg',
    title: 'Hair Styling',
    span: 'col-span-1 row-span-1'
  },
  {
    url: '/skincare.jpeg',
    title: 'Skincare',
    span: 'col-span-1 row-span-1'
  },
  {
    url: '1.jpeg',
    title: 'Handmade Crafts',
    span: 'col-span-1 md:col-span-2 row-span-1'
  },
  {
    url: '3.jpeg',
    title: 'Salon Experience',
    span: 'col-span-1 md:col-span-2 row-span-1'
  }
];

export function Gallery() {
  return (
    <section id="gallery" className="py-20 md:py-32 bg-[#0A0705]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 md:mb-16 gap-6">
          <div className="max-w-2xl">
            <span className="text-[#D4AF37] font-light tracking-[0.3em] uppercase text-xs md:text-sm mb-4 block">
              Our Portfolio
            </span>
            <h2 className="text-3xl md:text-5xl font-serif text-gray-100 tracking-wide">
              A Glimpse of Our Work
            </h2>
          </div>
          <a
            href="https://wa.me/94763924293"
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center text-[#D4AF37] uppercase tracking-[0.15em] text-sm font-light hover:text-[#E5C158] transition-colors"
          >
            Book your session 
            <span className="ml-3 transition-transform duration-300 group-hover:translate-x-2">→</span>
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 auto-rows-[250px]">
          {images.map((image, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.8, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
              className={`relative overflow-hidden group border border-[#D4AF37]/20 ${image.span}`}
            >
              <img
                src={image.url}
                alt={image.title}
                className="w-full h-full object-cover transition-transform duration-1000 ease-out group-hover:scale-105 opacity-80 group-hover:opacity-100 grayscale-[20%] group-hover:grayscale-0" 
              />
              
              {/* Luxury Dark Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#110C08] via-[#110C08]/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-8">
                <div className="translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                  <h3 className="text-[#D4AF37] font-serif text-xl md:text-2xl tracking-wider mb-3">
                    {image.title}
                  </h3>
                  <div className="h-[1px] w-12 bg-[#D4AF37] opacity-60"></div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}