import React from 'react';
import { Facebook, Instagram } from 'lucide-react';

export function Footer() {
  return (
    <footer className="relative bg-[#0A0705] text-gray-300 pt-20 pb-10">
      {/* Subtle top border gradient */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-[1px] bg-gradient-to-r from-transparent via-[#D4AF37]/30 to-transparent"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 lg:gap-20 mb-16 border-b border-[#D4AF37]/10 pb-16">
          
          {/* Brand */}
          <div>
            <a href="#" className="flex mb-8 inline-block group">
              <img
                src="/Sangeetha_BCC_(1).png"
                alt="Sangeetha Beauty Care & Crafts"
                className="h-16 md:h-20 object-contain transition-transform duration-500 group-hover:scale-105" 
              />
            </a>
            <p className="text-gray-400 font-light text-sm max-w-sm leading-relaxed mb-8">
              Premium beauty care, expert hair styling, and exquisite handmade
              crafts tailored for the modern woman in Kotagala Town.
            </p>
            <div className="flex space-x-4">
              <a
                href="https://www.facebook.com/share/1EtLXeKw4z/?mibextid=wwXIfr"
                className="w-10 h-10 bg-[#110C08] border border-[#D4AF37]/30 flex items-center justify-center text-[#D4AF37] hover:bg-[#D4AF37] hover:text-[#110C08] transition-all duration-500"
              >
                <Facebook size={18} strokeWidth={1.5} />
              </a>
              <a
                href="https://www.instagram.com/sangeetha_beautycareandspa?igsh=Yng1b3N2Mml1eHg="
                className="w-10 h-10 bg-[#110C08] border border-[#D4AF37]/30 flex items-center justify-center text-[#D4AF37] hover:bg-[#D4AF37] hover:text-[#110C08] transition-all duration-500"
              >
                <Instagram size={18} strokeWidth={1.5} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-serif text-xl mb-6 text-[#D4AF37] tracking-wider">Quick Links</h4>
            <ul className="space-y-4">
              {['About', 'Services', 'Gallery', 'Testimonials', 'Contact'].map(
                (link) => (
                  <li key={link}>
                    <a
                      href={`#${link.toLowerCase()}`}
                      className="text-gray-400 font-light text-sm hover:text-[#D4AF37] transition-all duration-300 flex items-center group"
                    >
                      {/* Animated dash on hover */}
                      <span className="w-0 h-[1px] bg-[#D4AF37] mr-0 transition-all duration-300 group-hover:w-3 group-hover:mr-3"></span>
                      {link}
                    </a>
                  </li>
                )
              )}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-serif text-xl mb-6 text-[#D4AF37] tracking-wider">Contact Us</h4>
            <ul className="space-y-5 text-sm text-gray-400 font-light">
              <li className="flex items-start">
                <span className="text-[#D4AF37] mr-4 text-xs mt-1">◆</span>
                Kotagala Town, Sri Lanka
              </li>
              <li className="flex items-start">
                <span className="text-[#D4AF37] mr-4 text-xs mt-1">◆</span>
                <a
                  href="https://wa.me/94763924293"
                  className="hover:text-[#D4AF37] transition-colors"
                >
                  +94 76 392 4293
                </a>
              </li>
              <li className="flex items-start break-all">
                <span className="text-[#D4AF37] mr-4 text-xs mt-1">◆</span>
                <a
                  href="mailto:info@sangeetha-beauty-care.com"
                  className="hover:text-[#D4AF37] transition-colors"
                >
                  info@sangeetha-beauty-care.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="text-center text-gray-500 text-[0.65rem] md:text-xs tracking-[0.2em] uppercase font-light">
          <p>
            &copy; {new Date().getFullYear()} Sangeetha Beauty Care & Crafts.
            <br className="md:hidden mt-2" /> All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}