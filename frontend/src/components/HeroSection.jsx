import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Sparkles, Activity, Zap, Clock, Bot } from 'lucide-react';
import ParticleBackground from './ParticleBackground';

const AnimatedCounter = ({ end, suffix = '', duration = 2 }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let startTime;
    let animationFrame;

    const animate = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / (duration * 1000), 1);
      const easeOut = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(easeOut * end));
      if (progress < 1) {
        animationFrame = requestAnimationFrame(animate);
      }
    };

    animationFrame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationFrame);
  }, [end, duration]);

  return <span>{count}{suffix}</span>;
};

const HeroSection = () => {
  const metrics = [
    { value: 5, suffix: '+', label: 'AI Solutions Designed' },
    { value: 10, suffix: '+', label: 'Processes Automated' },
    { value: 100, suffix: '+', label: 'Hours Saved' },
    { value: 5, suffix: '', label: 'Industries Targeted' },
  ];

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-24 pb-12">
      <ParticleBackground />
      
      <div className="absolute inset-0 bg-gradient-to-b from-blue-500/5 via-transparent to-transparent pointer-events-none" />
      
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 py-12">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* LEFT SIDE */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="inline-flex items-center space-x-2 px-4 py-2 rounded-full bg-blue-500/10 border border-blue-500/20"
              data-testid="hero-badge"
            >
              <Sparkles className="w-4 h-4 text-blue-400" />
              <span className="text-blue-400 text-sm font-medium">AI Automation Consultancy</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.6 }}
              className="text-5xl md:text-6xl lg:text-7xl font-bold leading-[1.05] tracking-tight"
              style={{ fontFamily: 'Space Grotesk, sans-serif' }}
              data-testid="hero-headline"
            >
              <span className="text-white">Building </span>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-blue-600">AI Systems</span>
              <span className="text-white"> That Replace Manual Business Workflows</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.6 }}
              className="text-lg md:text-xl text-gray-400 leading-relaxed max-w-2xl"
              style={{ fontFamily: 'Inter, sans-serif' }}
              data-testid="hero-subheadline"
            >
              I help businesses automate repetitive operations using{' '}
              <span className="text-white font-semibold">AI Agents</span>,{' '}
              <span className="text-white font-semibold">Workflow Automation</span>,{' '}
              <span className="text-white font-semibold">RAG Systems</span>,{' '}
              <span className="text-white font-semibold">Intelligent Chatbots</span>, and{' '}
              <span className="text-white font-semibold">Custom AI Solutions</span>.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.6 }}
              className="flex flex-col sm:flex-row gap-4"
            >
              <motion.a
                href="#projects"
                whileHover={{ scale: 1.05, boxShadow: '0 0 30px rgba(59, 130, 246, 0.4)' }}
                whileTap={{ scale: 0.95 }}
                className="inline-flex items-center justify-center space-x-2 px-8 py-4 bg-blue-500 text-white rounded-xl font-semibold text-lg hover:bg-blue-600 transition-all duration-300"
                data-testid="hero-view-projects-btn"
              >
                <span>View Case Studies</span>
                <ArrowRight className="w-5 h-5" />
              </motion.a>
              
              <motion.a
                href="#contact"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="inline-flex items-center justify-center px-8 py-4 bg-white/5 backdrop-blur-sm text-white rounded-xl font-semibold text-lg border border-white/10 hover:bg-white/10 hover:border-white/20 transition-all duration-300"
                data-testid="hero-contact-btn"
              >
                Schedule Discovery Call
              </motion.a>
            </motion.div>

            {/* Animated Metrics */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7, duration: 0.6 }}
              className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-8 border-t border-white/10"
              data-testid="hero-metrics"
            >
              {metrics.map((metric, index) => (
                <div key={index} className="space-y-1">
                  <div 
                    className="text-3xl md:text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-blue-600"
                    style={{ fontFamily: 'Space Grotesk, sans-serif' }}
                  >
                    <AnimatedCounter end={metric.value} suffix={metric.suffix} />
                  </div>
                  <div className="text-xs md:text-sm text-gray-400 leading-tight">{metric.label}</div>
                </div>
              ))}
            </motion.div>
          </motion.div>

          {/* RIGHT SIDE - Profile + Floating Cards */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="relative hidden lg:block"
          >
            <div className="relative w-full aspect-square max-w-lg mx-auto">
              {/* Background glow */}
              <div className="absolute inset-0 bg-gradient-to-br from-blue-500/20 to-blue-600/20 rounded-full blur-3xl animate-pulse" />
              
              {/* Profile image */}
              <motion.div
                animate={{ 
                  boxShadow: [
                    '0 0 30px rgba(59, 130, 246, 0.3)',
                    '0 0 60px rgba(59, 130, 246, 0.5)',
                    '0 0 30px rgba(59, 130, 246, 0.3)',
                  ],
                }}
                transition={{ duration: 3, repeat: Infinity }}
                className="relative rounded-2xl overflow-hidden border-2 border-blue-500/30"
                data-testid="hero-profile-image"
              >
                <img
                  src="https://customer-assets.emergentagent.com/job_58849b01-db0e-4f2b-af9f-7e656469c4c5/artifacts/gchgrg4e_file_00000000d30c72068543a3fda0f9d6fb%20%281%29.png"
                  alt="Kiran - AI Automation Developer"
                  className="w-full h-full object-cover"
                />
              </motion.div>

              {/* Floating Card 1 - AI Workflow (Top Left) */}
              <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1, duration: 0.6 }}
                className="absolute -top-4 -left-12 z-20"
              >
                <motion.div
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                  className="bg-black/60 backdrop-blur-xl rounded-xl p-4 border border-blue-500/30 shadow-2xl shadow-blue-500/20 min-w-[200px]"
                  data-testid="floating-card-workflow"
                >
                  <div className="flex items-center space-x-2 mb-2">
                    <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                    <span className="text-xs text-gray-400 font-semibold uppercase tracking-wider">AI Workflow</span>
                  </div>
                  <div className="text-xs text-white font-mono">
                    <div className="flex items-center gap-1 flex-wrap">
                      <span className="text-blue-400">Trigger</span>
                      <span className="text-gray-500">→</span>
                      <span className="text-purple-400">AI Agent</span>
                      <span className="text-gray-500">→</span>
                      <span className="text-cyan-400">Action</span>
                    </div>
                  </div>
                </motion.div>
              </motion.div>

              {/* Floating Card 2 - Success Rate (Top Right) */}
              <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.2, duration: 0.6 }}
                className="absolute top-12 -right-8 z-20"
              >
                <motion.div
                  animate={{ y: [0, 10, 0] }}
                  transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
                  className="bg-black/60 backdrop-blur-xl rounded-xl p-4 border border-blue-500/30 shadow-2xl shadow-blue-500/20"
                  data-testid="floating-card-success"
                >
                  <div className="flex items-center space-x-2 mb-1">
                    <Activity className="w-3 h-3 text-blue-400" />
                    <span className="text-xs text-gray-400 font-semibold uppercase tracking-wider">Success Rate</span>
                  </div>
                  <div className="text-2xl font-bold text-white" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                    98.7<span className="text-blue-400">%</span>
                  </div>
                </motion.div>
              </motion.div>

              {/* Floating Card 3 - Active Automations (Bottom Left) */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.4, duration: 0.6 }}
                className="absolute bottom-16 -left-16 z-20"
              >
                <motion.div
                  animate={{ y: [0, -8, 0] }}
                  transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
                  className="bg-black/60 backdrop-blur-xl rounded-xl p-4 border border-blue-500/30 shadow-2xl shadow-blue-500/20"
                  data-testid="floating-card-automations"
                >
                  <div className="flex items-center space-x-2 mb-1">
                    <Bot className="w-3 h-3 text-blue-400" />
                    <span className="text-xs text-gray-400 font-semibold uppercase tracking-wider">Active</span>
                  </div>
                  <div className="text-2xl font-bold text-white" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                    24 <span className="text-xs text-gray-400 font-normal">automations</span>
                  </div>
                </motion.div>
              </motion.div>

              {/* Floating Card 4 - Response Time (Bottom Right) */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.6, duration: 0.6 }}
                className="absolute -bottom-4 -right-4 z-20"
              >
                <motion.div
                  animate={{ y: [0, 8, 0] }}
                  transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
                  className="bg-black/60 backdrop-blur-xl rounded-xl p-4 border border-blue-500/30 shadow-2xl shadow-blue-500/20"
                  data-testid="floating-card-response"
                >
                  <div className="flex items-center space-x-2 mb-1">
                    <Clock className="w-3 h-3 text-blue-400" />
                    <span className="text-xs text-gray-400 font-semibold uppercase tracking-wider">Response</span>
                  </div>
                  <div className="text-2xl font-bold text-white" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                    &lt;5<span className="text-blue-400 text-base">s</span>
                  </div>
                </motion.div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
