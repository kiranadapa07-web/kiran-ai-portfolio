import React, { useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { Home, Stethoscope, Plane, Megaphone, Building2, ArrowRight, TrendingUp } from 'lucide-react';

const IndustrySolutionsSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const [activeIndex, setActiveIndex] = useState(null);

  const solutions = [
    {
      icon: Home,
      industry: 'Real Estate',
      problem: 'Agents waste hours qualifying unfit buyers, slowing response to serious prospects.',
      solution: 'AI Lead Qualification System',
      solutionDetail: 'AI engages every inquiry, scores intent, and schedules visits — only qualified buyers reach your agents.',
      impact: '80% less screening time',
      features: ['Lead scoring', 'Automated follow-up', 'Property recommendations', 'Site visit scheduling'],
      gradient: 'from-blue-500/10 to-cyan-500/10',
    },
    {
      icon: Stethoscope,
      industry: 'Dental Clinics',
      problem: 'Missed calls become lost patients. Receptionists drown in scheduling and reminders.',
      solution: 'AI Receptionist',
      solutionDetail: '24/7 patient assistant handling bookings, reminders, FAQs, and follow-ups across WhatsApp and web.',
      impact: '24/7 patient coverage',
      features: ['Appointment booking', 'Patient reminders', 'FAQ automation', 'Follow-up management'],
      gradient: 'from-purple-500/10 to-pink-500/10',
    },
    {
      icon: Plane,
      industry: 'Travel Agencies',
      problem: 'Custom itineraries take hours per client — sales pipelines stall.',
      solution: 'AI Travel Planner',
      solutionDetail: 'Generate personalized itineraries, cost estimates, and PDF quotes in minutes, not hours.',
      impact: 'Hours → Minutes',
      features: ['Personalized itineraries', 'Cost estimation', 'Hotel recommendations', 'Automated quotations'],
      gradient: 'from-green-500/10 to-emerald-500/10',
    },
    {
      icon: Megaphone,
      industry: 'Marketing Agencies',
      problem: 'Content production bottlenecks limit client capacity and revenue.',
      solution: 'AI Content Engine',
      solutionDetail: 'Automate research, generation, approvals, scheduling, and weekly performance reporting.',
      impact: '70% faster output',
      features: ['Content generation', 'Campaign automation', 'Scheduling', 'Performance reporting'],
      gradient: 'from-orange-500/10 to-yellow-500/10',
    },
    {
      icon: Building2,
      industry: 'Private Hospitals',
      problem: 'Administrative overload causes delays, missed appointments, and staff burnout.',
      solution: 'AI Patient Management Assistant',
      solutionDetail: 'Automates patient intake, scheduling, reminders, and daily management reporting.',
      impact: 'Reduced admin load',
      features: ['Appointment automation', 'Patient communication', 'Reminder system', 'Reporting dashboard'],
      gradient: 'from-red-500/10 to-rose-500/10',
    },
  ];

  return (
    <section id="solutions" ref={ref} className="relative py-32 px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <div className="inline-flex items-center space-x-2 px-4 py-2 rounded-full bg-blue-500/10 border border-blue-500/20 mb-6">
            <span className="text-blue-400 text-sm font-medium uppercase tracking-wider">Industry Solutions</span>
          </div>
          <h2
            className="text-5xl md:text-6xl font-bold text-white mb-6"
            style={{ fontFamily: 'Space Grotesk, sans-serif' }}
            data-testid="industry-solutions-title"
          >
            AI Solutions By Industry
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Custom-built AI systems addressing the exact operational pain points of each industry.
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-transparent via-blue-500 to-transparent mx-auto mt-6" />
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {solutions.map((item, index) => {
            const Icon = item.icon;
            const isActive = activeIndex === index;

            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                onMouseEnter={() => setActiveIndex(index)}
                onMouseLeave={() => setActiveIndex(null)}
                whileHover={{ y: -8 }}
                className="group relative cursor-pointer"
                data-testid={`industry-card-${index}`}
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${item.gradient} rounded-3xl blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />

                <div className="relative bg-gradient-to-br from-white/[0.07] to-white/[0.02] backdrop-blur-xl rounded-3xl p-8 border border-white/10 hover:border-blue-500/40 transition-all duration-300 h-full">
                  {/* Header */}
                  <div className="flex items-start justify-between mb-6">
                    <div className="flex items-center space-x-4">
                      <motion.div
                        animate={isActive ? { rotate: 360 } : { rotate: 0 }}
                        transition={{ duration: 0.6 }}
                        className="flex-shrink-0 w-14 h-14 bg-blue-500/10 rounded-xl flex items-center justify-center border border-blue-500/20"
                      >
                        <Icon className="w-7 h-7 text-blue-400" />
                      </motion.div>
                      <h3
                        className="text-2xl font-bold text-white"
                        style={{ fontFamily: 'Space Grotesk, sans-serif' }}
                      >
                        {item.industry}
                      </h3>
                    </div>
                    
                    {/* Impact Badge */}
                    <div className="flex items-center space-x-1 px-3 py-1.5 bg-green-500/10 rounded-full border border-green-500/20">
                      <TrendingUp className="w-3 h-3 text-green-400" />
                      <span className="text-xs text-green-400 font-semibold">{item.impact}</span>
                    </div>
                  </div>

                  {/* Flow: Problem → Solution → Impact */}
                  <div className="space-y-5">
                    {/* Problem */}
                    <div className="flex items-start space-x-3">
                      <div className="flex-shrink-0 mt-1">
                        <div className="w-2 h-2 bg-red-400 rounded-full" />
                      </div>
                      <div className="flex-1">
                        <span className="text-xs font-bold text-red-400 uppercase tracking-wider">Business Problem</span>
                        <p className="text-gray-300 mt-1 leading-relaxed text-sm">{item.problem}</p>
                      </div>
                    </div>

                    {/* Arrow */}
                    <div className="flex justify-center">
                      <motion.div
                        animate={isActive ? { y: [0, 3, 0] } : {}}
                        transition={{ duration: 1, repeat: Infinity }}
                      >
                        <ArrowRight className="w-4 h-4 text-blue-400 rotate-90" />
                      </motion.div>
                    </div>

                    {/* Solution */}
                    <div className="flex items-start space-x-3">
                      <div className="flex-shrink-0 mt-1">
                        <div className="w-2 h-2 bg-blue-400 rounded-full" />
                      </div>
                      <div className="flex-1">
                        <span className="text-xs font-bold text-blue-400 uppercase tracking-wider">AI Solution</span>
                        <p className="text-white font-semibold mt-1 text-sm">{item.solution}</p>
                        <p className="text-gray-400 mt-1 text-sm leading-relaxed">{item.solutionDetail}</p>
                      </div>
                    </div>

                    {/* Features */}
                    <motion.div
                      initial={false}
                      animate={{ height: isActive ? 'auto' : 0, opacity: isActive ? 1 : 0 }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden"
                    >
                      <div className="pt-2 border-t border-white/10 mt-2">
                        <span className="text-xs font-bold text-purple-400 uppercase tracking-wider mb-2 block">Key Features</span>
                        <div className="grid grid-cols-2 gap-1.5">
                          {item.features.map((feature, idx) => (
                            <div key={idx} className="flex items-center space-x-1.5">
                              <span className="text-blue-400 text-xs">→</span>
                              <span className="text-gray-300 text-xs">{feature}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </motion.div>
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
