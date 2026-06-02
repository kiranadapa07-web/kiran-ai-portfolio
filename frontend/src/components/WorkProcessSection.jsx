import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Phone, Search, Lightbulb, Code, TestTube, Rocket, HeadphonesIcon } from 'lucide-react';

const WorkProcessSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const steps = [
    { icon: Phone, title: 'Discovery Call', description: 'Understanding your business needs' },
    { icon: Search, title: 'Business Analysis', description: 'Identifying automation opportunities' },
    { icon: Lightbulb, title: 'Solution Design', description: 'Creating custom AI architecture' },
    { icon: Code, title: 'Development', description: 'Building intelligent systems' },
    { icon: TestTube, title: 'Testing', description: 'Ensuring quality and reliability' },
    { icon: Rocket, title: 'Deployment', description: 'Launching your automation' },
    { icon: HeadphonesIcon, title: 'Support & Optimization', description: 'Continuous improvement' },
  ];

  return (
    <section ref={ref} className="relative py-32 px-6 lg:px-8 bg-gradient-to-b from-transparent via-blue-500/5 to-transparent">
      <div className="max-w-5xl mx-auto">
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
            How We Work Together
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-transparent via-blue-500 to-transparent mx-auto" />
        </motion.div>

        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-8 md:left-12 top-0 bottom-0 w-0.5 bg-gradient-to-b from-blue-500 via-blue-400 to-blue-500" />

          <div className="space-y-12">
            {steps.map((step, index) => {
              const Icon = step.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -50 }}
                  animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
                  transition={{ duration: 0.6, delay: index * 0.15 }}
                  className="relative flex items-start gap-6 md:gap-8"
                >
                  <motion.div
                    whileHover={{ scale: 1.2, rotate: 360 }}
                    transition={{ duration: 0.6 }}
                    className="relative z-10 flex-shrink-0"
                  >
                    <div className="w-16 h-16 md:w-20 md:h-20 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl flex items-center justify-center border-4 border-black shadow-lg shadow-blue-500/50">
                      <Icon className="w-8 h-8 md:w-10 md:h-10 text-white" />
                    </div>
                  </motion.div>

                  <motion.div
                    whileHover={{ scale: 1.02 }}
                    className="flex-1 bg-gradient-to-br from-white/[0.07] to-white/[0.02] backdrop-blur-xl rounded-2xl p-6 md:p-8 border border-white/10 hover:border-blue-500/30 transition-all duration-300"
                  >
                    <h3 
                      className="text-2xl md:text-3xl font-bold text-white mb-2"
                      style={{ fontFamily: 'Space Grotesk, sans-serif' }}
                    >
                      {step.title}
                    </h3>
                    <p className="text-gray-400 text-lg">{step.description}</p>
                  </motion.div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default WorkProcessSection;
