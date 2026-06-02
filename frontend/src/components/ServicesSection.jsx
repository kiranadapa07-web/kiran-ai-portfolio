import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Cog, MessageCircle, BookOpen, Sparkles } from 'lucide-react';

const ServicesSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const services = [
    {
      icon: Cog,
      title: 'AI Automation Systems',
      description: 'Automate repetitive business processes using intelligent workflows.',
      gradient: 'from-blue-500/20 to-cyan-500/20',
    },
    {
      icon: MessageCircle,
      title: 'AI Chatbots',
      description: '24/7 customer support, lead generation, and appointment booking.',
      gradient: 'from-purple-500/20 to-pink-500/20',
    },
    {
      icon: BookOpen,
      title: 'RAG Applications',
      description: 'Private knowledge assistants trained on company data.',
      gradient: 'from-green-500/20 to-emerald-500/20',
    },
    {
      icon: Sparkles,
      title: 'Custom AI Solutions',
      description: 'Tailored AI systems for unique business requirements.',
      gradient: 'from-orange-500/20 to-yellow-500/20',
    },
  ];

  return (
    <section id="services" ref={ref} className="relative py-32 px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <h2 
            className="text-5xl md:text-6xl font-bold text-white mb-6"
            style={{ fontFamily: 'Space Grotesk, sans-serif' }}
          >
            Services
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-transparent via-blue-500 to-transparent mx-auto" />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ y: -10 }}
                className="group relative"
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${service.gradient} rounded-3xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
                
                <div className="relative h-full bg-gradient-to-br from-white/[0.07] to-white/[0.02] backdrop-blur-xl rounded-3xl p-8 md:p-10 border border-white/10 hover:border-white/20 transition-all duration-300">
                  <div className="flex items-start space-x-6">
                    <motion.div
                      whileHover={{ rotate: 360, scale: 1.1 }}
                      transition={{ duration: 0.6 }}
                      className="flex-shrink-0 w-16 h-16 bg-gradient-to-br from-blue-500/20 to-blue-600/20 rounded-2xl flex items-center justify-center border border-blue-500/20"
                    >
                      <Icon className="w-8 h-8 text-blue-400" />
                    </motion.div>
                    
                    <div className="flex-1">
                      <h3 
                        className="text-2xl md:text-3xl font-bold text-white mb-4"
                        style={{ fontFamily: 'Space Grotesk, sans-serif' }}
                      >
                        {service.title}
                      </h3>
                      <p 
                        className="text-lg text-gray-400 leading-relaxed"
                        style={{ fontFamily: 'Inter, sans-serif' }}
                      >
                        {service.description}
                      </p>
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
