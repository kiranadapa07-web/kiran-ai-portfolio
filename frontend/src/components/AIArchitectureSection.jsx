import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Bell, Database, Brain, Gauge, Wrench, FileText, BarChart } from 'lucide-react';

const AIArchitectureSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const steps = [
    { icon: Bell, title: 'Trigger Event', description: 'User action or scheduled event' },
    { icon: Database, title: 'Data Collection', description: 'Gather relevant information' },
    { icon: Brain, title: 'AI Analysis', description: 'Process with AI models' },
    { icon: Gauge, title: 'Decision Engine', description: 'Smart routing logic' },
    { icon: Wrench, title: 'Action Execution', description: 'Automated tasks' },
    { icon: Database, title: 'CRM / Database Update', description: 'Store results' },
    { icon: BarChart, title: 'Reports & Notifications', description: 'Insights delivered' },
  ];

  return (
    <section ref={ref} className="relative py-32 px-6 lg:px-8 bg-gradient-to-b from-transparent via-blue-500/5 to-transparent">
      <div className="max-w-6xl mx-auto">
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
            How My AI Systems Work
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-transparent via-blue-500 to-transparent mx-auto" />
        </motion.div>

        <div className="relative">
          {/* Connecting line */}
          <div className="absolute left-1/2 transform -translate-x-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-blue-500/50 via-blue-400/30 to-blue-500/50 hidden md:block" />

          <div className="space-y-8">
            {steps.map((step, index) => {
              const Icon = step.icon;
              const isEven = index % 2 === 0;
              
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: isEven ? -50 : 50 }}
                  animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: isEven ? -50 : 50 }}
                  transition={{ duration: 0.6, delay: index * 0.15 }}
                  className={`flex items-center gap-8 ${isEven ? 'md:flex-row' : 'md:flex-row-reverse'}`}
                >
                  <div className={`flex-1 ${isEven ? 'md:text-right' : 'md:text-left'}`}>
                    <motion.div
                      whileHover={{ scale: 1.02 }}
                      className="inline-block"
                    >
                      <div className="bg-gradient-to-br from-white/10 to-white/[0.02] backdrop-blur-xl rounded-2xl p-6 border border-white/10 hover:border-blue-500/30 transition-all duration-300">
                        <h3 
                          className="text-2xl font-bold text-white mb-2"
                          style={{ fontFamily: 'Space Grotesk, sans-serif' }}
                        >
                          {step.title}
                        </h3>
                        <p className="text-gray-400">{step.description}</p>
                      </div>
                    </motion.div>
                  </div>

                  <motion.div
                    whileHover={{ scale: 1.1, rotate: 360 }}
                    transition={{ duration: 0.6 }}
                    className="relative z-10 flex-shrink-0"
                  >
                    <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl flex items-center justify-center border-4 border-black shadow-lg shadow-blue-500/50">
                      <Icon className="w-8 h-8 text-white" />
                    </div>
                  </motion.div>

                  <div className="flex-1 hidden md:block" />
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AIArchitectureSection;
