import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Mail, Calendar, Send } from 'lucide-react';

const ContactSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="contact" ref={ref} className="relative py-32 px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 
            className="text-5xl md:text-6xl font-bold text-white mb-6"
            style={{ fontFamily: 'Space Grotesk, sans-serif' }}
          >
            Let's Build Something Intelligent
          </h2>
          <p className="text-xl md:text-2xl text-gray-400">
            Ready to automate your business processes and unlock new growth opportunities?
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="bg-gradient-to-br from-white/[0.07] to-white/[0.02] backdrop-blur-xl rounded-3xl p-8 md:p-12 border border-white/10"
        >
          <div className="flex items-center justify-center space-x-3 mb-8">
            <Mail className="w-6 h-6 text-blue-400" />
            <a 
              href="mailto:kiranadapa07@gmail.com"
              className="text-2xl md:text-3xl font-semibold text-white hover:text-blue-400 transition-colors duration-200"
            >
              kiranadapa07@gmail.com
            </a>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <motion.a
              href="mailto:kiranadapa07@gmail.com?subject=Discovery Call Request"
              whileHover={{ scale: 1.05, boxShadow: '0 0 30px rgba(59, 130, 246, 0.3)' }}
              whileTap={{ scale: 0.95 }}
              className="inline-flex items-center justify-center space-x-2 px-8 py-4 bg-blue-500 text-white rounded-xl font-semibold text-lg hover:bg-blue-600 transition-all duration-300"
            >
              <Calendar className="w-5 h-5" />
              <span>Book a Discovery Call</span>
            </motion.a>
            
            <motion.a
              href="mailto:kiranadapa07@gmail.com"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-flex items-center justify-center space-x-2 px-8 py-4 bg-white/5 backdrop-blur-sm text-white rounded-xl font-semibold text-lg border border-white/10 hover:bg-white/10 hover:border-white/20 transition-all duration-300"
            >
              <Send className="w-5 h-5" />
              <span>Contact Me</span>
            </motion.a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ContactSection;
