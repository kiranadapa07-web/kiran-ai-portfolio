import React, { useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { Cpu } from 'lucide-react';

const TechnologyEcosystemSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const [hoveredNode, setHoveredNode] = useState(null);

  // Positioned in a circle around the center node
  const nodes = [
    { id: 'openai', label: 'OpenAI', category: 'AI', angle: 0, color: '#10A37F' },
    { id: 'claude', label: 'Claude', category: 'AI', angle: 32, color: '#D97757' },
    { id: 'gemini', label: 'Gemini', category: 'AI', angle: 64, color: '#4285F4' },
    { id: 'langchain', label: 'LangChain', category: 'Framework', angle: 96, color: '#1C3D5A' },
    { id: 'n8n', label: 'n8n', category: 'Automation', angle: 128, color: '#EA4B71' },
    { id: 'python', label: 'Python', category: 'Backend', angle: 160, color: '#3776AB' },
    { id: 'fastapi', label: 'FastAPI', category: 'Backend', angle: 192, color: '#009688' },
    { id: 'postgres', label: 'PostgreSQL', category: 'Database', angle: 224, color: '#336791' },
    { id: 'supabase', label: 'Supabase', category: 'Database', angle: 256, color: '#3ECF8E' },
    { id: 'docker', label: 'Docker', category: 'DevOps', angle: 288, color: '#2496ED' },
    { id: 'aws', label: 'AWS', category: 'Cloud', angle: 320, color: '#FF9900' },
  ];

  const radius = 220;
  const centerX = 0;
  const centerY = 0;

  const getNodePosition = (angle) => {
    const radian = (angle * Math.PI) / 180;
    return {
      x: centerX + radius * Math.cos(radian),
      y: centerY + radius * Math.sin(radian),
    };
  };

  return (
    <section id="tech" ref={ref} className="relative py-32 px-6 lg:px-8 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <div className="inline-flex items-center space-x-2 px-4 py-2 rounded-full bg-blue-500/10 border border-blue-500/20 mb-6">
            <span className="text-blue-400 text-sm font-medium uppercase tracking-wider">Powered By Modern Tech</span>
          </div>
          <h2
            className="text-5xl md:text-6xl font-bold text-white mb-6"
            style={{ fontFamily: 'Space Grotesk, sans-serif' }}
            data-testid="technology-ecosystem-title"
          >
            Technology Ecosystem
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            A connected stack of best-in-class AI, automation, and cloud tools — orchestrated into one intelligent platform.
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-transparent via-blue-500 to-transparent mx-auto mt-6" />
        </motion.div>

        {/* Network Graph */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative w-full h-[600px] md:h-[700px] flex items-center justify-center"
          data-testid="tech-network-graph"
        >
          <div className="relative" style={{ width: '600px', height: '600px' }}>
            {/* SVG for connection lines */}
            <svg
              className="absolute inset-0 w-full h-full pointer-events-none"
              viewBox="-300 -300 600 600"
              style={{ overflow: 'visible' }}
            >
              <defs>
                <radialGradient id="lineGradient" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="rgba(59, 130, 246, 0.8)" />
                  <stop offset="100%" stopColor="rgba(59, 130, 246, 0.1)" />
                </radialGradient>
                <filter id="glow">
                  <feGaussianBlur stdDeviation="3" result="coloredBlur" />
                  <feMerge>
                    <feMergeNode in="coloredBlur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
              </defs>

              {nodes.map((node) => {
                const pos = getNodePosition(node.angle);
                const isActive = hoveredNode === node.id || hoveredNode === null;
                return (
                  <motion.line
                    key={node.id}
                    initial={{ pathLength: 0, opacity: 0 }}
                    animate={isInView ? { pathLength: 1, opacity: isActive ? 0.4 : 0.1 } : { pathLength: 0 }}
                    transition={{ duration: 1, delay: 0.5 }}
                    x1={0}
                    y1={0}
                    x2={pos.x}
                    y2={pos.y}
                    stroke="url(#lineGradient)"
                    strokeWidth={hoveredNode === node.id ? 2 : 1}
                    filter="url(#glow)"
                  />
                );
              })}

              {/* Animated pulse along lines */}
              {nodes.map((node, idx) => {
                const pos = getNodePosition(node.angle);
                return (
                  <motion.circle
                    key={`pulse-${node.id}`}
                    r="3"
                    fill="#3B82F6"
                    initial={{ cx: 0, cy: 0, opacity: 0 }}
                    animate={isInView ? {
                      cx: [0, pos.x],
                      cy: [0, pos.y],
                      opacity: [0, 1, 0],
                    } : {}}
                    transition={{
                      duration: 2,
                      delay: 1 + idx * 0.3,
                      repeat: Infinity,
                      repeatDelay: 4,
                      ease: 'easeInOut',
                    }}
                    filter="url(#glow)"
                  />
                );
              })}
            </svg>

            {/* Center Node */}
            <motion.div
              initial={{ scale: 0 }}
              animate={isInView ? { scale: 1 } : { scale: 0 }}
              transition={{ duration: 0.6, delay: 0.3, type: 'spring' }}
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20"
            >
              <motion.div
                animate={{
                  boxShadow: [
                    '0 0 30px rgba(59, 130, 246, 0.5)',
                    '0 0 60px rgba(59, 130, 246, 0.8)',
                    '0 0 30px rgba(59, 130, 246, 0.5)',
                  ],
                }}
                transition={{ duration: 3, repeat: Infinity }}
                className="w-32 h-32 md:w-40 md:h-40 bg-gradient-to-br from-blue-500 to-blue-700 rounded-full flex flex-col items-center justify-center border-4 border-blue-400/50 cursor-pointer"
                data-testid="center-node"
              >
                <Cpu className="w-8 h-8 md:w-10 md:h-10 text-white mb-1" />
                <span className="text-xs md:text-sm font-bold text-white text-center px-2 leading-tight" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                  AI Automation<br />Platform
                </span>
              </motion.div>
            </motion.div>

            {/* Orbit Nodes */}
            {nodes.map((node, index) => {
              const pos = getNodePosition(node.angle);
              const isHovered = hoveredNode === node.id;
              const isDimmed = hoveredNode !== null && hoveredNode !== node.id;

              return (
                <div
                  key={node.id}
                  className="absolute top-1/2 left-1/2 z-10"
                  style={{
                    transform: `translate(calc(-50% + ${pos.x}px), calc(-50% + ${pos.y}px))`,
                  }}
                >
                  <motion.div
                    initial={{ opacity: 0, scale: 0 }}
                    animate={isInView ? { opacity: isDimmed ? 0.4 : 1, scale: 1 } : { opacity: 0, scale: 0 }}
                    transition={{ duration: 0.5, delay: 0.5 + index * 0.08 }}
                    onMouseEnter={() => setHoveredNode(node.id)}
                    onMouseLeave={() => setHoveredNode(null)}
                    className="relative cursor-pointer"
                    data-testid={`tech-node-${node.id}`}
                  >
                    <motion.div
                      whileHover={{ scale: 1.2 }}
                      animate={isHovered ? {
                        boxShadow: `0 0 40px ${node.color}`,
                      } : {
                        boxShadow: `0 0 20px rgba(59, 130, 246, 0.4)`,
                      }}
                      className="w-20 h-20 md:w-24 md:h-24 bg-gradient-to-br from-white/[0.15] to-white/[0.05] backdrop-blur-xl rounded-2xl flex flex-col items-center justify-center border border-white/30 hover:border-blue-500/70 transition-all duration-300"
                    >
                      <div
                        className="w-8 h-8 md:w-10 md:h-10 rounded-lg flex items-center justify-center mb-1"
                        style={{ backgroundColor: `${node.color}30` }}
                      >
                        <span className="text-lg md:text-xl font-bold" style={{ color: node.color }}>
                          {node.label.charAt(0)}
                        </span>
                      </div>
                      <span className="text-xs md:text-sm font-semibold text-white text-center px-1 leading-tight" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                        {node.label}
                      </span>
                    </motion.div>

                    {/* Tooltip on hover */}
                    {isHovered && (
                      <motion.div
                        initial={{ opacity: 0, y: -5 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="absolute -bottom-10 left-1/2 -translate-x-1/2 bg-black/90 backdrop-blur-sm px-3 py-1 rounded-lg border border-blue-500/30 whitespace-nowrap z-30"
                      >
                        <span className="text-xs text-blue-400 font-medium">{node.category}</span>
                      </motion.div>
                    )}
                  </motion.div>
                </div>
              );
            })}
          </div>
        </motion.div>

        {/* Tech category legend (mobile-friendly) */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ delay: 1.5 }}
          className="flex flex-wrap gap-3 justify-center mt-8"
        >
          {['AI', 'Framework', 'Automation', 'Backend', 'Database', 'DevOps', 'Cloud'].map((cat) => (
            <span
              key={cat}
              className="px-4 py-1.5 bg-blue-500/10 text-blue-300 rounded-full text-xs font-medium border border-blue-500/20"
            >
              {cat}
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default TechnologyEcosystemSection;
