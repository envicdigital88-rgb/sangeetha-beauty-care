import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';

export function Contact() {
  // Form input state
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  // Submission state
  const [formState, setFormState] = useState('idle'); // 'idle' | 'submitting' | 'success' | 'error'

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.id]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormState('submitting');

    try {
      // Sending data to Web3Forms API
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json'
        },
        body: JSON.stringify({
          // OYAGE WEB3FORMS ACCESS KEY EKA METHANATA DANNA
          access_key: '261de4ec-2d93-420f-9614-1f60f894f473', 
          subject: 'New Website Inquiry - Sangeetha Beauty Care',
          name: formData.name,
          email: formData.email,
          message: formData.message,
        })
      });

      const result = await response.json();

      if (result.success) {
        setFormState('success');
        setFormData({ name: '', email: '', message: '' }); // Clear form
        setTimeout(() => setFormState('idle'), 4000);
      } else {
        setFormState('error');
        setTimeout(() => setFormState('idle'), 4000);
      }
    } catch (error) {
      console.error('Error submitting form:', error);
      setFormState('error');
      setTimeout(() => setFormState('idle'), 4000);
    }
  };

  return (
    <section id="contact" className="py-20 md:py-32 bg-[#110C08] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
          
          {/* Contact Info Side */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className="text-[#D4AF37] font-light tracking-[0.3em] uppercase text-xs md:text-sm mb-5 block">
              Get In Touch
            </span>
            <h2 className="text-3xl md:text-5xl font-serif text-gray-100 mb-6 tracking-wide">
              Visit Our Salon
            </h2>
            <p className="text-gray-400 font-light mb-12 max-w-md leading-relaxed">
              We'd love to hear from you. Book an appointment or reach out with
              any questions about our services and crafts.
            </p>

            <div className="space-y-10">
              <div className="flex items-start group">
                <div className="w-14 h-14 bg-[#0A0705] border border-[#D4AF37]/30 flex items-center justify-center text-[#D4AF37] shrink-0 mr-6 transition-all duration-500 group-hover:bg-[#D4AF37] group-hover:text-[#110C08]">
                  <MapPin size={24} strokeWidth={1.5} />
                </div>
                <div>
                  <h4 className="font-serif text-xl font-medium text-gray-100 mb-2 tracking-wider">
                    Location
                  </h4>
                  <p className="text-gray-400 font-light">
                    Kotagala Town, Sri Lanka
                  </p>
                </div>
              </div>

              <div className="flex items-start group">
                <div className="w-14 h-14 bg-[#0A0705] border border-[#D4AF37]/30 flex items-center justify-center text-[#D4AF37] shrink-0 mr-6 transition-all duration-500 group-hover:bg-[#D4AF37] group-hover:text-[#110C08]">
                  <Phone size={24} strokeWidth={1.5} />
                </div>
                <div>
                  <h4 className="font-serif text-xl font-medium text-gray-100 mb-2 tracking-wider">
                    Phone / WhatsApp
                  </h4>
                  <a
                    href="https://wa.me/94763924293"
                    className="text-gray-400 font-light hover:text-[#D4AF37] transition-colors"
                  >
                    +94 76 392 4293
                  </a>
                </div>
              </div>

              <div className="flex items-start group">
                <div className="w-14 h-14 bg-[#0A0705] border border-[#D4AF37]/30 flex items-center justify-center text-[#D4AF37] shrink-0 mr-6 transition-all duration-500 group-hover:bg-[#D4AF37] group-hover:text-[#110C08]">
                  <Mail size={24} strokeWidth={1.5} />
                </div>
                <div>
                  <h4 className="font-serif text-xl font-medium text-gray-100 mb-2 tracking-wider">
                    Email
                  </h4>
                  <a
                    href="mailto:info@sangeetha-beauty-care.com"
                    className="text-gray-400 font-light hover:text-[#D4AF37] transition-colors break-all"
                  >
                    info@sangeetha-beauty-care.com
                  </a>
                </div>
              </div>

              <div className="flex items-start group">
                <div className="w-14 h-14 bg-[#0A0705] border border-[#D4AF37]/30 flex items-center justify-center text-[#D4AF37] shrink-0 mr-6 transition-all duration-500 group-hover:bg-[#D4AF37] group-hover:text-[#110C08]">
                  <Clock size={24} strokeWidth={1.5} />
                </div>
                <div>
                  <h4 className="font-serif text-xl font-medium text-gray-100 mb-2 tracking-wider">
                    Hours
                  </h4>
                  <p className="text-gray-400 font-light">
                    Mon - Sun: 9:00 AM - 7:00 PM
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Contact Form Side */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="bg-[#0A0705] border border-[#D4AF37]/20 p-8 md:p-12 relative"
          >
            {/* Decorative corner accent */}
            <div className="absolute top-0 right-0 w-16 h-16 border-t-2 border-r-2 border-[#D4AF37]/40"></div>

            <h3 className="text-2xl md:text-3xl font-serif text-gray-100 mb-8 tracking-wider">
              Send Us a Message
            </h3>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-xs uppercase tracking-[0.1em] font-medium text-[#D4AF37] mb-2">
                  Full Name
                </label>
                <input
                  type="text"
                  id="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-[#110C08] border border-[#D4AF37]/20 text-gray-100 focus:outline-none focus:border-[#D4AF37] transition-colors font-light placeholder:text-gray-600 rounded-none"
                  placeholder="Jane Doe"
                />
              </div>
              
              <div>
                <label htmlFor="email" className="block text-xs uppercase tracking-[0.1em] font-medium text-[#D4AF37] mb-2">
                  Email Address
                </label>
                <input
                  type="email"
                  id="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-[#110C08] border border-[#D4AF37]/20 text-gray-100 focus:outline-none focus:border-[#D4AF37] transition-colors font-light placeholder:text-gray-600 rounded-none"
                  placeholder="jane@example.com"
                />
              </div>
              
              <div>
                <label htmlFor="message" className="block text-xs uppercase tracking-[0.1em] font-medium text-[#D4AF37] mb-2">
                  Message
                </label>
                <textarea
                  id="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={4}
                  className="w-full px-4 py-3 bg-[#110C08] border border-[#D4AF37]/20 text-gray-100 focus:outline-none focus:border-[#D4AF37] transition-colors resize-none font-light placeholder:text-gray-600 rounded-none"
                  placeholder="How can we help you?"
                ></textarea>
              </div>
              
              <button
                type="submit"
                disabled={formState === 'submitting' || formState === 'success'}
                className={`w-full py-4 text-sm tracking-[0.2em] uppercase font-medium transition-all duration-300 rounded-none ${
                  formState === 'success'
                    ? 'bg-green-600 text-white'
                    : formState === 'error'
                    ? 'bg-red-600 text-white'
                    : 'bg-[#D4AF37] text-[#110C08] hover:bg-[#E5C158] hover:shadow-[0_0_20px_rgba(212,175,55,0.3)]'
                } disabled:opacity-80 disabled:cursor-not-allowed`}
              >
                {formState === 'submitting' && 'Sending...'}
                {formState === 'success' && 'Message Sent!'}
                {formState === 'error' && 'Error! Try Again.'}
                {formState === 'idle' && 'Send Message'}
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}