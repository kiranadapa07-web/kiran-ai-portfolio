import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { Mail, Linkedin, Github, ArrowRight, Calendar, Sparkles } from 'lucide-react';

// Animated neural network canvas background
const NeuralNetworkBackground = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animationFrameId;
    let nodes = [];

    const resizeCanvas = () => {
      const parent = canvas.parentElement;
      canvas.width = parent.offsetWidth;
      canvas.height = parent.offsetHeight;
    };

    const createNodes = () => {
      nodes = [];
      // 3-layer neural network
      const layers = [4, 6, 6, 4];
      const padX = canvas.width * 0.15;
      const usableW = canvas.width - padX * 2;
      const padY = canvas.height * 0.2;
      const usableH = canvas.height - padY * 2;

      layers.forEach((count, layerIdx) => {
        const x = padX + (usableW * layerIdx) / (layers.length - 1);
        for (let i = 0; i < count; i++) {
          const y = padY + (usableH * (i + 0.5)) / count;
          nodes.push({
            x,
            y,
            layer: layerIdx,
            radius: 3 + Math.random() * 2,
            pulse: Math.random() * Math.PI * 2,
          });
        }
      });
    };

    resizeCanvas();
    createNodes();
    window.addEventListener('resize', () => {
      resizeCanvas();
      createNodes();
    });

    let time = 0;

    const animate = () => {
      time += 0.01;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Draw connections
      nodes.forEach((node) => {
        const nextLayer = nodes.filter((n) => n.layer === node.layer + 1);
        nextLayer.forEach((target) => {
          const pulse = (Math.sin(time * 2 + node.pulse) + 1) / 2;
          const opacity = 0.05 + pulse * 0.15;
          ctx.strokeStyle = `rgba(59, 130, 246, ${opacity})`;
          ctx.lineWidth = 0.5;
          ctx.beginPath();
          ctx.moveTo(node.x, node.y);
          ctx.lineTo(target.x, target.y);
          ctx.stroke();

          // Animated data flow particle
          const t = (time + node.pulse) % 2 / 2;
          if (t < 1) {
            const px = node.x + (target.x - node.x) * t;
            const py = node.y + (target.y - node.y) * t;
            ctx.fillStyle = `rgba(96, 165, 250, ${0.8 * (1 - t)})`;
            ctx.beginPath();
            ctx.arc(px, py, 1.5, 0, Math.PI * 2);
            ctx.fill();
          }
        });
      });

      // Draw nodes
      nodes.forEach((node) => {
        const pulse = (Math.sin(time * 2 + node.pulse) + 1) / 2;
        const glow = 0.4 + pulse * 0.6;
        
        // Glow
        const gradient = ctx.createRadialGradient(node.x, node.y, 0, node.x, node.y, node.radius * 4);
        gradient.addColorStop(0, `rgba(59, 130, 246, ${glow * 0.5})`);
        gradient.addColorStop(1, 'rgba(59, 130, 246, 0)');
        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.arc(node.x, node.y, node.radius * 4, 0, Math.PI * 2);
        ctx.fill();

        // Node
        ctx.fillStyle = `rgba(96, 165, 250, ${glow})`;
        ctx.beginPath();
        ctx.arc(node.x, node.y, node.radius, 0, Math.PI * 2);
        ctx.fill();
      });

      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none opacity-60"
    />
  );
};

const FinalCTASection = () => {
  return (
    <section className="relative py-32 px-6 lg:px-8 overflow-hidden">
      {/* Neural network animated background */}
      <div className="absolute inset-0">
        <NeuralNetworkBackground />
      </div>

      <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/20 to-black/40 pointer-events-none" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(59,130,246,0.1),transparent_70%)] pointer-events-none" />

      <div className="relative z-10 max-w-5xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="space-y-8"
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center space-x-2 px-4 py-2 rounded-full bg-blue-500/10 border border-blue-500/30 backdrop-blur-md"
          >
            <Sparkles className="w-4 h-4 text-blue-400" />
            <span className="text-blue-400 text-sm font-medium">Start Your Automation Journey</span>
          </motion.div>

          <h2
            className="text-5xl md:text-7xl font-bold text-white leading-[1.05] tracking-tight"
            style={{ fontFamily: 'Space Grotesk, sans-serif' }}
            data-testid="final-cta-headline"
          >
            Ready To Automate
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-blue-600">
              Your Business?
            </span>
          </h2>

          <p className="text-xl md:text-2xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
            Stop wasting time on repetitive work. Let's build intelligent systems that work 24/7 for your business.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-8">
            <motion.a
              href="mailto:kiranadapa07@gmail.com?subject=Discovery Call Request"
              whileHover={{ scale: 1.05, boxShadow: '0 0 50px rgba(59, 130, 246, 0.5)' }}
              whileTap={{ scale: 0.95 }}
              className="inline-flex items-center justify-center space-x-2 px-10 py-5 bg-blue-500 text-white rounded-xl font-bold text-lg hover:bg-blue-600 transition-all duration-300"
              data-testid="final-cta-schedule-btn"
            >
              <Calendar className="w-5 h-5" />
              <span>Schedule a Discovery Call</span>
              <ArrowRight className="w-5 h-5" />
            </motion.a>

            <motion.a
              href="#solutions"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-flex items-center justify-center px-10 py-5 bg-white/5 backdrop-blur-sm text-white rounded-xl font-bold text-lg border border-white/10 hover:bg-white/10 hover:border-white/20 transition-all duration-300"
              data-testid="final-cta-explore-btn"
            >
              Explore AI Solutions
            </motion.a>
          </div>

          {/* Social Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex items-center justify-center space-x-4 pt-12"
          >
            <motion.a
              href="https://www.linkedin.com/in/kiran-adapa"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.2, y: -5 }}
              className="w-12 h-12 bg-white/5 backdrop-blur-sm rounded-xl flex items-center justify-center border border-white/10 hover:bg-blue-500/20 hover:border-blue-500/30 transition-all duration-300"
              data-testid="cta-linkedin"
            >
              <Linkedin className="w-5 h-5 text-white" />
            </motion.a>

            <motion.a
              href="https://github.com/kiranadapa"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.2, y: -5 }}
              className="w-12 h-12 bg-white/5 backdrop-blur-sm rounded-xl flex items-center justify-center border border-white/10 hover:bg-blue-500/20 hover:border-blue-500/30 transition-all duration-300"
              data-testid="cta-github"
            >
              <Github className="w-5 h-5 text-white" />
            </motion.a>

            <motion.a
              href="mailto:kiranadapa07@gmail.com"
              whileHover={{ scale: 1.2, y: -5 }}
              className="w-12 h-12 bg-white/5 backdrop-blur-sm rounded-xl flex items-center justify-center border border-white/10 hover:bg-blue-500/20 hover:border-blue-500/30 transition-all duration-300"
              data-testid="cta-email"
            >
              <Mail className="w-5 h-5 text-white" />
            </motion.a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default FinalCTASection;
