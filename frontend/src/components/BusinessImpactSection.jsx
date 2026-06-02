import React, { useRef, useEffect, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { TrendingUp, Zap, Clock, BarChart3 } from 'lucide-react';

const AnimatedNumber = ({ end, suffix = '', isInView }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isInView) return;
    let startTime;
    let animationFrame;
    const duration = 2;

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
  }, [end, isInView]);

  return <span>{count}{suffix}</span>;
};

const BusinessImpactSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const metrics = [
    {
      icon: TrendingUp,
      value: 80,
      suffix: '%',
      label: 'Lead Qualification Time Reduced',
      description: 'AI screens leads in seconds, not hours',
    },
    {
      icon: Zap,
      value: 70,
      suffix: '%',
      label: 'Faster Content Production',
      description: 'Marketing campaigns built at scale',
    },
    {
      icon: Clock,
      value: 24,
      suffix: '/7',
      label: 'AI Customer Support',
      description: 'Always-on, never miss a customer',
      isText: true,
      displayValue: '24/7',
    },
    {
      icon: BarChart3,
      value: 100,
      suffix: '+',
      label: 'Hours Saved Through Automation',
      description: 'Reclaim time for high-value work',
    },
  ];

  return (
    <section id="impact" ref={ref} className="relative py-32 px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <div className="inline-flex items-center space-x-2 px-4 py-2 rounded-full bg-blue-500/10 border border-blue-500/20 mb-6">
            <span className="text-blue-400 text-sm font-medium uppercase tracking-wider">Measurable Outcomes</span>
          </div>
          <h2
            className="text-5xl md:text-6xl font-bold text-white mb-6"
            style={{ fontFamily: 'Space Grotesk, sans-serif' }}
            data-testid="business-impact-title"
          >
            Business Impact
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Real numbers from real automations. Built to deliver outcomes that matter to your bottom line.
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-transparent via-blue-500 to-transparent mx-auto mt-6" />
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {metrics.map((metric, index) => {
            const Icon = metric.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ y: -8 }}
                className="group relative"
                data-testid={`impact-metric-${index}`}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-blue-500/20 to-blue-600/10 rounded-3xl blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                
                <div className="relative h-full bg-gradient-to-br from-white/[0.07] to-white/[0.02] backdrop-blur-xl rounded-3xl p-8 border border-white/10 hover:border-blue-500/40 transition-all duration-300">
                  <motion.div
                    whileHover={{ rotate: 360, scale: 1.1 }}
                    transition={{ duration: 0.6 }}
                    className="w-14 h-14 bg-blue-500/10 rounded-2xl flex items-center justify-center border border-blue-500/20 mb-6"
                  >
                    <Icon className="w-7 h-7 text-blue-400" />
                  </motion.div>

                  <div
                    className="text-5xl md:text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-br from-white to-gray-400 mb-3"
                    style={{ fontFamily: 'Space Grotesk, sans-serif' }}
                  >
                    {metric.isText ? (
                      <span>{metric.displayValue}</span>
                    ) : (
                      <AnimatedNumber end={metric.value} suffix={metric.suffix} isInView={isInView} />
                    )}
                  </div>

                  <h3 className="text-base font-semibold text-white mb-2 leading-tight">
                    {metric.label}
                  </h3>
                  <p className="text-sm text-gray-400 leading-relaxed">
                    {metric.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default BusinessImpactSection;
