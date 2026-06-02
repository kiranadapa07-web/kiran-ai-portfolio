import React from 'react';
import { motion } from 'framer-motion';
import { Mail, Linkedin, Github, Heart } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="relative py-12 px-6 lg:px-8 border-t border-white/10">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-8">
          {/* Brand */}
          <div>
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="text-2xl font-bold mb-4"
              style={{ fontFamily: 'Space Grotesk, sans-serif' }}
            >
              <span className="text-white">KIRAN</span>
              <span className="text-blue-500">.</span>
            </motion.div>
            <p className="text-gray-400">
              AI Automation Developer building intelligent systems for modern businesses.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold mb-4" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
              Quick Links
            </h3>
            <ul className="space-y-2">
              <li>
                <a href="#about" className="text-gray-400 hover:text-white transition-colors duration-200">
                  About
                </a>
              </li>
              <li>
                <a href="#services" className="text-gray-400 hover:text-white transition-colors duration-200">
                  Services
                </a>
              </li>
              <li>
                <a href="#projects" className="text-gray-400 hover:text-white transition-colors duration-200">
                  Projects
                </a>
              </li>
              <li>
                <a href="#contact" className="text-gray-400 hover:text-white transition-colors duration-200">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Connect */}
          <div>
            <h3 className="text-white font-semibold mb-4" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
              Connect
            </h3>
            <div className="flex items-center space-x-4">
              <motion.a
                href="https://www.linkedin.com/in/kiran-adapa"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.2, y: -5 }}
                className="w-10 h-10 bg-white/5 backdrop-blur-sm rounded-lg flex items-center justify-center border border-white/10 hover:bg-blue-500/20 hover:border-blue-500/30 transition-all duration-300"
              >
                <Linkedin className="w-4 h-4 text-white" />
              </motion.a>
              
              <motion.a
                href="https://github.com/kiranadapa"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.2, y: -5 }}
                className="w-10 h-10 bg-white/5 backdrop-blur-sm rounded-lg flex items-center justify-center border border-white/10 hover:bg-blue-500/20 hover:border-blue-500/30 transition-all duration-300"
              >
                <Github className="w-4 h-4 text-white" />
              </motion.a>
              
              <motion.a
                href="mailto:kiranadapa07@gmail.com"
                whileHover={{ scale: 1.2, y: -5 }}
                className="w-10 h-10 bg-white/5 backdrop-blur-sm rounded-lg flex items-center justify-center border border-white/10 hover:bg-blue-500/20 hover:border-blue-500/30 transition-all duration-300"
              >
                <Mail className="w-4 h-4 text-white" />
              </motion.a>
            </div>
            <a 
              href="mailto:kiranadapa07@gmail.com"
              className="block text-gray-400 hover:text-blue-400 transition-colors duration-200 mt-4"
            >
              kiranadapa07@gmail.com
            </a>
          </div>
        </div>

        {/* Bottom */}
        <div className="pt-8 border-t border-white/10">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-gray-400 text-sm">
              © {new Date().getFullYear()} Kiran. All rights reserved.
            </p>
            <p className="text-gray-400 text-sm flex items-center space-x-2">
              <span>Built with</span>
              <Heart className="w-4 h-4 text-red-500 fill-current" />
              <span>and AI</span>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
