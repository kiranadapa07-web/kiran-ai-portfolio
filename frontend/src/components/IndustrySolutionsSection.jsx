import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Home, Stethoscope, Plane, Megaphone, Building2 } from 'lucide-react';

const IndustrySolutionsSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const solutions = [
    {
      icon: Home,
      industry: 'Real Estate',
      problem: 'Unqualified leads waste agent time.',
      solution: 'AI Lead Qualification System',
      features: ['Lead scoring', 'Automated follow-up', 'Property recommendations', 'Site visit scheduling'],
    },
    {
      icon: Stethoscope,
      industry: 'Dental Clinics',
      problem: 'Missed appointments and lost calls.',
      solution: 'AI Receptionist',
      features: ['Appointment booking', 'Patient reminders', 'FAQ automation', 'Follow-up management'],
    },
    {
      icon: Plane,
      industry: 'Travel Agencies',
      problem: 'Manual itinerary creation.',
      solution: 'AI Travel Planner',
      features: ['Personalized itineraries', 'Cost estimation', 'Hotel recommendations', 'Automated quotations'],
    },
    {
      icon: Megaphone,
      industry: 'Marketing Agencies',
      problem: 'Content creation bottlenecks.',
      solution: 'AI Content Engine',
      features: ['Content generation', 'Campaign automation', 'Scheduling', 'Performance reporting'],
    },
    {
      icon: Building2,
      industry: 'Private Hospitals',
      problem: 'Administrative overload.',
      solution: 'AI Patient Management Assistant',
      features: ['Appointment automation', 'Patient communication', 'Reminder system', 'Reporting dashboard'],
    },
  ];

  return (
    <section ref={ref} className="relative py-32 px-6 lg:px-8">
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
            AI Solutions By Industry
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-transparent via-blue-500 to-transparent mx-auto" />
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {solutions.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ y: -5 }}
                className="group relative"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-purple-500/10 rounded-3xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                
                <div className="relative bg-gradient-to-br from-white/[0.07] to-white/[0.02] backdrop-blur-xl rounded-3xl p-8 border border-white/10 hover:border-blue-500/30 transition-all duration-300 h-full">
                  <div className="flex items-start space-x-4 mb-6">
                    <div className="flex-shrink-0 w-14 h-14 bg-blue-500/10 rounded-xl flex items-center justify-center border border-blue-500/20">
                      <Icon className="w-7 h-7 text-blue-400" />
                    </div>
                    <div>
                      <h3 
                        className="text-2xl font-bold text-white mb-2"
                        style={{ fontFamily: 'Space Grotesk, sans-serif' }}
                      >
                        {item.industry}
                      </h3>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div>
                      <span className="text-sm font-semibold text-red-400 uppercase tracking-wide">Problem</span>
                      <p className="text-gray-400 mt-1">{item.problem}</p>
                    </div>

                    <div>
                      <span className="text-sm font-semibold text-green-400 uppercase tracking-wide">Solution</span>
                      <p className="text-white font-semibold mt-1">{item.solution}</p>
                    </div>

                    <div>
                      <span className="text-sm font-semibold text-blue-400 uppercase tracking-wide mb-2 block">Features</span>
                      <ul className="space-y-2">
                        {item.features.map((feature, idx) => (
                          <li key={idx} className="flex items-start space-x-2">
                            <span className="text-blue-400 mt-1">•</span>
                            <span className="text-gray-300">{feature}</span>
                          </li>
                        ))}
                      </ul>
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

export default IndustrySolutionsSection;
