import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Bot, X, Send, Sparkles } from 'lucide-react';

// Knowledge base built from website content
const knowledgeBase = {
  services: {
    keywords: ['service', 'services', 'what do you do', 'offer', 'offering', 'provide'],
    answer: "I offer 4 core AI services: 1) AI Automation Systems — automate repetitive workflows, 2) AI Chatbots — 24/7 customer support and lead gen, 3) RAG Applications — private knowledge assistants trained on your data, and 4) Custom AI Solutions — tailored systems for unique requirements.",
  },
  projects: {
    keywords: ['project', 'projects', 'case study', 'case studies', 'portfolio', 'work', 'example'],
    answer: "I've built 6 featured case studies across industries: AI Lead Qualification (Real Estate) — 80% screening reduction, Smart Dental Receptionist — 24/7 booking, AI Travel Planner — quotes in minutes, Content Automation Engine — 70% faster production, Patient Management Assistant (Hospitals), and Business Growth Agent for SMBs. Scroll to the Case Studies section to explore each one.",
  },
  industries: {
    keywords: ['industry', 'industries', 'sector', 'who', 'clients'],
    answer: "I currently build AI solutions for 5 industries: Real Estate, Dental Clinics, Travel Agencies, Marketing Agencies, and Private Hospitals. Each solution is tailored to the unique operational challenges of that sector.",
  },
  technology: {
    keywords: ['tech', 'technology', 'stack', 'tools', 'language', 'framework'],
    answer: "My stack combines best-in-class AI and automation tools: OpenAI, Claude, Gemini, LangChain for AI; n8n for workflow automation; Python, FastAPI, Node.js for backend; PostgreSQL, Supabase, MongoDB for data; and Docker, AWS, Vercel for cloud deployment.",
  },
  contact: {
    keywords: ['contact', 'email', 'reach', 'hire', 'book', 'call', 'discovery', 'consultation'],
    answer: "You can reach me at kiranadapa07@gmail.com or use the 'Schedule Discovery Call' button. I typically respond within a few hours and can set up a free 30-minute discovery call to understand your business needs.",
  },
  process: {
    keywords: ['process', 'work', 'how', 'workflow', 'steps', 'methodology'],
    answer: "My process has 7 steps: 1) Discovery Call, 2) Business Analysis, 3) AI Solution Design, 4) Development, 5) Testing, 6) Deployment, and 7) Support & Optimization. Each project is custom-scoped after the discovery call.",
  },
  pricing: {
    keywords: ['price', 'cost', 'pricing', 'budget', 'how much', 'rate'],
    answer: "Pricing depends on scope, complexity, and integrations required. After the discovery call I provide a transparent fixed-price proposal. Email kiranadapa07@gmail.com to get a custom quote.",
  },
  rag: {
    keywords: ['rag', 'retrieval', 'knowledge base', 'private ai', 'company data'],
    answer: "RAG (Retrieval-Augmented Generation) Applications are private AI assistants trained on your company's data — documents, SOPs, knowledge bases. They answer staff and customer questions accurately, using only your verified content as the source of truth.",
  },
  chatbot: {
    keywords: ['chatbot', 'bot', 'chat', 'assistant', 'whatsapp', 'messenger'],
    answer: "I build intelligent AI chatbots for 24/7 customer support, lead qualification, appointment booking, and FAQ automation. They integrate with WhatsApp, websites, Facebook, Instagram, and your CRM.",
  },
  automation: {
    keywords: ['automation', 'automate', 'workflow', 'n8n', 'zapier', 'integrate'],
    answer: "I design end-to-end workflow automations that connect your tools (CRM, email, calendar, databases) and trigger AI-powered actions. Built on n8n, Make, Zapier, or custom Python — whatever fits best.",
  },
};

const suggestedQuestions = [
  'What services do you offer?',
  'Show me your projects',
  'Which industries do you serve?',
  'What is your tech stack?',
  'How can I contact you?',
];

const getResponse = (input) => {
  const lower = input.toLowerCase();
  
  // Greeting
  if (/^(hi|hello|hey|yo|sup|greet)/i.test(lower)) {
    return "Hi! I'm Kiran's AI assistant. Ask me anything about his AI services, case studies, industries served, tech stack, or how to get in touch.";
  }

  // Thanks
  if (/thank|thanks|thx/i.test(lower)) {
    return "You're welcome! Anything else you'd like to know about Kiran's AI solutions?";
  }

  // Match knowledge base
  for (const topic of Object.values(knowledgeBase)) {
    if (topic.keywords.some(kw => lower.includes(kw))) {
      return topic.answer;
    }
  }

  // Fallback
  return "Great question! For specifics on that, the best next step is a quick discovery call. Email Kiran at kiranadapa07@gmail.com or click 'Schedule Discovery Call'. Meanwhile, you can ask me about services, projects, industries, tech stack, or process.";
};

const AIAssistant = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      content: "Hi! I'm Kiran's AI assistant. Ask me about his AI automation services, case studies, or how to get started.",
    },
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const handleSend = (text) => {
    const userMessage = text || input;
    if (!userMessage.trim()) return;

    setMessages((prev) => [...prev, { role: 'user', content: userMessage }]);
    setInput('');
    setIsTyping(true);

    setTimeout(() => {
      const response = getResponse(userMessage);
      setMessages((prev) => [...prev, { role: 'assistant', content: response }]);
      setIsTyping(false);
    }, 700);
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <>
      {/* Floating Button */}
      <motion.button
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 2, duration: 0.5, type: 'spring' }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-6 z-50 w-14 h-14 md:w-16 md:h-16 bg-gradient-to-br from-blue-500 to-blue-700 rounded-full flex items-center justify-center shadow-2xl shadow-blue-500/50 border-2 border-blue-400/30"
        style={{
          boxShadow: '0 0 30px rgba(59, 130, 246, 0.6)',
        }}
        data-testid="ai-assistant-button"
        aria-label="Open AI Assistant"
      >
        <motion.div
          animate={{ rotate: isOpen ? 90 : 0 }}
          transition={{ duration: 0.3 }}
        >
          {isOpen ? (
            <X className="w-6 h-6 md:w-7 md:h-7 text-white" />
          ) : (
            <Bot className="w-6 h-6 md:w-7 md:h-7 text-white" />
          )}
        </motion.div>

        {!isOpen && (
          <motion.span
            animate={{ scale: [1, 1.3, 1], opacity: [0.5, 0, 0.5] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="absolute inset-0 rounded-full border-2 border-blue-400"
          />
        )}
      </motion.button>

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 50, scale: 0.9 }}
            transition={{ duration: 0.3 }}
            className="fixed bottom-24 right-4 md:right-6 z-50 w-[calc(100vw-2rem)] sm:w-[400px] h-[560px] max-h-[80vh] bg-black/80 backdrop-blur-2xl rounded-3xl border border-blue-500/30 shadow-2xl shadow-blue-500/20 flex flex-col overflow-hidden"
            data-testid="ai-assistant-window"
          >
            {/* Header */}
            <div className="px-5 py-4 border-b border-white/10 bg-gradient-to-r from-blue-500/10 to-transparent flex items-center space-x-3">
              <div className="relative">
                <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-blue-700 rounded-xl flex items-center justify-center">
                  <Sparkles className="w-5 h-5 text-white" />
                </div>
                <span className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-green-400 rounded-full border-2 border-black" />
              </div>
              <div className="flex-1">
                <h3
                  className="text-white font-bold text-base"
                  style={{ fontFamily: 'Space Grotesk, sans-serif' }}
                >
                  Ask About My AI Solutions
                </h3>
                <p className="text-xs text-gray-400">Trained on this website</p>
              </div>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3" data-testid="ai-assistant-messages">
              {messages.map((msg, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[85%] px-4 py-2.5 rounded-2xl text-sm leading-relaxed ${
                      msg.role === 'user'
                        ? 'bg-blue-500 text-white rounded-br-sm'
                        : 'bg-white/5 text-gray-200 border border-white/10 rounded-bl-sm'
                    }`}
                  >
                    {msg.content}
                  </div>
                </motion.div>
              ))}

              {isTyping && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="flex justify-start"
                >
                  <div className="bg-white/5 border border-white/10 px-4 py-3 rounded-2xl rounded-bl-sm">
                    <div className="flex space-x-1">
                      <motion.span
                        animate={{ y: [0, -4, 0] }}
                        transition={{ duration: 0.6, repeat: Infinity, delay: 0 }}
                        className="w-1.5 h-1.5 bg-blue-400 rounded-full"
                      />
                      <motion.span
                        animate={{ y: [0, -4, 0] }}
                        transition={{ duration: 0.6, repeat: Infinity, delay: 0.15 }}
                        className="w-1.5 h-1.5 bg-blue-400 rounded-full"
                      />
                      <motion.span
                        animate={{ y: [0, -4, 0] }}
                        transition={{ duration: 0.6, repeat: Infinity, delay: 0.3 }}
                        className="w-1.5 h-1.5 bg-blue-400 rounded-full"
                      />
                    </div>
                  </div>
                </motion.div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {/* Suggested Questions */}
            {messages.length <= 1 && (
              <div className="px-4 pb-2">
                <p className="text-xs text-gray-500 mb-2 uppercase tracking-wider font-semibold">Suggested</p>
                <div className="flex flex-wrap gap-2">
                  {suggestedQuestions.map((q, idx) => (
                    <button
                      key={idx}
                      onClick={() => handleSend(q)}
                      className="text-xs px-3 py-1.5 bg-blue-500/10 text-blue-300 rounded-full border border-blue-500/20 hover:bg-blue-500/20 hover:border-blue-500/40 transition-all duration-200"
                      data-testid={`suggested-question-${idx}`}
                    >
                      {q}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Input */}
            <div className="px-4 py-3 border-t border-white/10 bg-black/40">
              <div className="flex items-center space-x-2 bg-white/5 rounded-2xl px-3 py-2 border border-white/10 focus-within:border-blue-500/40 transition-colors">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={handleKeyPress}
                  placeholder="Ask anything about AI solutions..."
                  className="flex-1 bg-transparent text-white placeholder-gray-500 text-sm focus:outline-none"
                  data-testid="ai-assistant-input"
                />
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => handleSend()}
                  disabled={!input.trim()}
                  className="w-8 h-8 bg-blue-500 rounded-lg flex items-center justify-center hover:bg-blue-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                  data-testid="ai-assistant-send"
                  aria-label="Send message"
                >
                  <Send className="w-4 h-4 text-white" />
                </motion.button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default AIAssistant;
