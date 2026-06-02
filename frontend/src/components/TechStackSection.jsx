import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const TechStackSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const categories = [
    {
      name: 'AI',
      techs: ['OpenAI', 'Claude', 'Gemini', 'LangChain'],
    },
    {
      name: 'Automation',
      techs: ['n8n', 'Make', 'Zapier'],
    },
    {
      name: 'Frontend',
      techs: ['React', 'Next.js', 'Tailwind CSS'],
    },
    {
      name: 'Backend',
      techs: ['Python', 'FastAPI', 'Node.js'],
    },
    {
      name: 'Database',
      techs: ['PostgreSQL', 'Supabase', 'MongoDB'],
    },
    {
      name: 'Cloud',
      techs: ['Docker', 'AWS', 'Vercel'],
    },
  ];

  return (
    <section id="tech" ref={ref} className="relative py-32 px-6 lg:px-8">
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
            Tech Stack
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-transparent via-blue-500 to-transparent mx-auto" />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {categories.map((category, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -5 }}
              className="bg-gradient-to-br from-white/[0.07] to-white/[0.02] backdrop-blur-xl rounded-2xl p-6 border border-white/10 hover:border-blue-500/30 transition-all duration-300"
            >
              <h3 
                className="text-2xl font-bold text-white mb-4"
                style={{ fontFamily: 'Space Grotesk, sans-serif' }}
              >
                {category.name}
              </h3>
              <div className="flex flex-wrap gap-2">
                {category.techs.map((tech, idx) => (
                  <motion.span
                    key={idx}
                    whileHover={{ scale: 1.1 }}
                    className="px-4 py-2 bg-blue-500/10 text-blue-300 rounded-lg text-sm font-medium border border-blue-500/20 hover:bg-blue-500/20 hover:border-blue-500/40 transition-all duration-200"
                  >
                    {tech}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TechStackSection;
