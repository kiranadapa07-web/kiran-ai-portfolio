import React from 'react';
import { motion } from 'framer-motion';
import { Mail, Linkedin, Github, Heart } from 'lucide-react';

const Footer = () => {
  const services = [
    'AI Automation',
    'AI Chatbots',
    'RAG Systems',
    'Workflow Automation',
    'Enterprise AI Solutions',
  ];

  const quickLinks = [
    { name: 'About', href: '#about' },
    { name: 'Solutions', href: '#solutions' },
    { name: 'Case Studies', href: '#projects' },
    { name: 'Tech Ecosystem', href: '#tech' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <footer className="relative py-16 px-6 lg:px-8 border-t border-white/10 bg-black/40">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="text-2xl font-bold mb-4 inline-block"
              style={{ fontFamily: 'Space Grotesk, sans-serif' }}
            >
              <span className="text-white">KIRAN</span>
              <span className="text-blue-500">.</span>
            </motion.div>
            <p className="text-gray-400 text-sm leading-relaxed">
              AI Automation Consultancy building intelligent systems that replace manual workflows for modern businesses.
            </p>
          </div>

          {/* Services */}
          <div>
            <h3
              className="text-white font-semibold mb-4 text-sm uppercase tracking-wider"
              style={{ fontFamily: 'Space Grotesk, sans-serif' }}
            >
              Services
            </h3>
            <ul className="space-y-2.5" data-testid="footer-services">
              {services.map((service) => (
                <li key={service}>
                  <a
                    href="#services"
                    className="text-gray-400 hover:text-blue-400 transition-colors duration-200 text-sm"
                  >
                    {service}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h3
              className="text-white font-semibold mb-4 text-sm uppercase tracking-wider"
              style={{ fontFamily: 'Space Grotesk, sans-serif' }}
            >
              Explore
            </h3>
            <ul className="space-y-2.5">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-gray-400 hover:text-blue-400 transition-colors duration-200 text-sm"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Connect */}
          <div>
            <h3
              className="text-white font-semibold mb-4 text-sm uppercase tracking-wider"
              style={{ fontFamily: 'Space Grotesk, sans-serif' }}
            >
              Connect
            </h3>
            <div className="space-y-3">
              <a
                href="mailto:kiranadapa07@gmail.com"
                className="flex items-center space-x-2 text-gray-400 hover:text-blue-400 transition-colors duration-200 text-sm"
                data-testid="footer-email"
              >
                <Mail className="w-4 h-4" />
                <span>kiranadapa07@gmail.com</span>
              </a>
              <a
                href="https://www.linkedin.com/in/kiran-adapa"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center space-x-2 text-gray-400 hover:text-blue-400 transition-colors duration-200 text-sm"
                data-testid="footer-linkedin"
              >
                <Linkedin className="w-4 h-4" />
                <span>LinkedIn</span>
              </a>
              <a
                href="https://github.com/kiranadapa"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center space-x-2 text-gray-400 hover:text-blue-400 transition-colors duration-200 text-sm"
                data-testid="footer-github"
              >
                <Github className="w-4 h-4" />
                <span>GitHub</span>
              </a>
            </div>

            <div className="flex items-center space-x-3 mt-6">
              <motion.a
                href="https://www.linkedin.com/in/kiran-adapa"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.2, y: -3 }}
                className="w-9 h-9 bg-white/5 backdrop-blur-sm rounded-lg flex items-center justify-center border border-white/10 hover:bg-blue-500/20 hover:border-blue-500/30 transition-all duration-300"
              >
                <Linkedin className="w-4 h-4 text-white" />
              </motion.a>

              <motion.a
                href="https://github.com/kiranadapa"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.2, y: -3 }}
                className="w-9 h-9 bg-white/5 backdrop-blur-sm rounded-lg flex items-center justify-center border border-white/10 hover:bg-blue-500/20 hover:border-blue-500/30 transition-all duration-300"
              >
                <Github className="w-4 h-4 text-white" />
              </motion.a>

              <motion.a
                href="mailto:kiranadapa07@gmail.com"
                whileHover={{ scale: 1.2, y: -3 }}
                className="w-9 h-9 bg-white/5 backdrop-blur-sm rounded-lg flex items-center justify-center border border-white/10 hover:bg-blue-500/20 hover:border-blue-500/30 transition-all duration-300"
              >
                <Mail className="w-4 h-4 text-white" />
              </motion.a>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="pt-8 border-t border-white/10">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-gray-500 text-sm">
              © {new Date().getFullYear()} Kiran. All rights reserved.
            </p>
            <p className="text-gray-500 text-sm flex items-center space-x-2">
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
