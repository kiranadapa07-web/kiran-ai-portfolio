import React, { useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { Home, Stethoscope, Plane, Megaphone, Building2, TrendingUp, ChevronDown, ChevronUp } from 'lucide-react';

const FeaturedProjectsSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const [expandedProject, setExpandedProject] = useState(null);

  const projects = [
    {
      id: 1,
      icon: Home,
      title: 'AI Lead Qualification System',
      industry: 'Real Estate',
      problem: 'Real estate agents spend hours answering repetitive questions from buyers who may not be serious. Many leads are unqualified, causing wasted time and delayed responses to genuine prospects.',
      solution: 'An AI-powered lead qualification system automatically engages with incoming leads, asks qualifying questions, evaluates buying intent, collects budget and location preferences, and schedules property visits for qualified buyers.',
      workflow: [
        'Lead submits inquiry through website, WhatsApp, Facebook Ads, or Instagram',
        'AI chatbot instantly responds',
        'AI asks: Budget range, Preferred location, Property type, Purchase timeline',
        'AI scores the lead',
        'Qualified leads are automatically added to CRM',
        'Site visit is scheduled automatically',
        'Agent receives complete lead profile',
      ],
      results: ['80% reduction in manual screening', 'Faster response times', 'Higher conversion rates', 'Better lead quality', 'Increased sales productivity'],
    },
    {
      id: 2,
      icon: Stethoscope,
      title: 'Smart Dental Clinic Receptionist',
      industry: 'Dental Clinics',
      problem: 'Receptionists spend significant time answering calls, booking appointments, rescheduling visits, and sending reminders. Missed calls often result in lost patients.',
      solution: 'An AI receptionist handles patient interactions 24/7, automating appointment booking, reminders, cancellations, and FAQ responses.',
      workflow: [
        'Patient contacts clinic via WhatsApp or website',
        'AI answers common questions',
        'AI checks dentist availability',
        'Appointment is booked automatically',
        'Confirmation is sent instantly',
        'Reminder messages are sent before appointment',
        'Missed appointments trigger follow-up messages',
      ],
      results: ['Reduced no-shows', '24/7 patient support', 'Increased appointment bookings', 'Lower administrative workload', 'Improved patient experience'],
    },
    {
      id: 3,
      icon: Plane,
      title: 'AI Travel Planning Assistant',
      industry: 'Travel Agencies',
      problem: 'Travel consultants spend hours preparing customized itineraries, calculating budgets, and creating quotations for clients.',
      solution: 'An AI travel assistant automatically creates personalized travel plans, estimates costs, and generates professional quotations.',
      workflow: [
        'Customer submits travel requirements',
        'AI analyzes: Destination, Budget, Duration, Interests',
        'AI generates itinerary',
        'Hotel and activity recommendations are added',
        'Cost estimation is calculated',
        'Professional PDF quotation is generated',
        'Proposal is emailed automatically',
      ],
      results: ['Quote generation reduced from hours to minutes', 'Increased client satisfaction', 'More inquiries handled daily', 'Faster sales process', 'Improved operational efficiency'],
    },
    {
      id: 4,
      icon: Megaphone,
      title: 'Marketing Agency Content Automation Engine',
      industry: 'Marketing Agencies',
      problem: 'Agencies spend large amounts of time researching content ideas, writing posts, creating campaigns, and managing publishing schedules.',
      solution: 'An AI-powered content engine automates idea generation, content creation, approval workflows, and publishing.',
      workflow: [
        'Client selects campaign objective',
        'AI researches trending topics',
        'AI generates: Social posts, Ad copy, Email campaigns, Blog outlines',
        'Content enters approval workflow',
        'Approved content is scheduled automatically',
        'Performance data is collected',
        'Reports are generated weekly',
      ],
      results: ['70% faster content production', 'More clients served simultaneously', 'Reduced content creation costs', 'Consistent publishing schedule', 'Improved campaign efficiency'],
    },
    {
      id: 5,
      icon: Building2,
      title: 'AI Patient Management Assistant',
      industry: 'Private Hospitals',
      problem: 'Hospitals face high volumes of appointment requests, patient inquiries, and administrative tasks, causing delays and staff overload.',
      solution: 'An AI patient management system automates patient communication, appointment scheduling, reminders, and inquiry handling.',
      workflow: [
        'Patient contacts hospital',
        'AI collects patient details',
        'Department and doctor are identified',
        'Appointment slots are checked automatically',
        'Appointment is booked',
        'Reminders are sent before visit',
        'Daily appointment reports are generated for management',
      ],
      results: ['Reduced administrative burden', 'Faster patient response times', 'Increased appointment efficiency', 'Better patient satisfaction', 'Improved hospital operation'],
    },
    {
      id: 6,
      icon: TrendingUp,
      title: 'AI Business Growth Agent',
      industry: 'Small & Medium Businesses',
      problem: 'Business owners struggle to consistently generate leads, identify opportunities, and follow up with prospects.',
      solution: 'An autonomous AI agent continuously finds prospects, analyzes businesses, identifies growth opportunities, generates personalized outreach, and manages follow-ups.',
      workflow: [
        'AI scrapes business directories',
        'Identifies potential prospects',
        'Analyzes websites and online presence',
        'Detects business problems',
        'Generates personalized emails',
        'Sends outreach automatically',
        'Tracks responses',
        'Books meetings for sales teams',
      ],
      results: ['Continuous lead generation', 'Personalized outreach at scale', 'Higher reply rates', 'Increased sales opportunities', 'Reduced manual prospecting effort'],
    },
  ];

  return (
    <section id="projects" ref={ref} className="relative py-32 px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <div className="inline-flex items-center space-x-2 px-4 py-2 rounded-full bg-blue-500/10 border border-blue-500/20 mb-6">
            <span className="text-blue-400 text-sm font-medium uppercase tracking-wider">Real-World Results</span>
          </div>
          <h2 
            className="text-5xl md:text-6xl font-bold text-white mb-6"
            style={{ fontFamily: 'Space Grotesk, sans-serif' }}
            data-testid="case-studies-title"
          >
            Case Studies
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Each project follows a clear path: identify the problem, design the AI solution, automate the workflow, deliver business impact.
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-transparent via-blue-500 to-transparent mx-auto mt-6" />
        </motion.div>

        <div className="space-y-6">
          {projects.map((project, index) => {
            const Icon = project.icon;
            const isExpanded = expandedProject === project.id;
            
            return (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="group"
              >
                <div className="bg-gradient-to-br from-white/[0.07] to-white/[0.02] backdrop-blur-xl rounded-3xl border border-white/10 hover:border-blue-500/30 transition-all duration-300 overflow-hidden">
                  <div className="p-8">
                    <div className="flex items-start justify-between mb-6">
                      <div className="flex items-start space-x-4 flex-1">
                        <div className="flex-shrink-0 w-14 h-14 bg-blue-500/10 rounded-xl flex items-center justify-center border border-blue-500/20">
                          <Icon className="w-7 h-7 text-blue-400" />
                        </div>
                        <div className="flex-1">
                          <span className="inline-block px-3 py-1 bg-blue-500/10 text-blue-400 text-sm font-semibold rounded-full mb-3">
                            {project.industry}
                          </span>
                          <h3 
                            className="text-3xl font-bold text-white mb-4"
                            style={{ fontFamily: 'Space Grotesk, sans-serif' }}
                          >
                            {project.title}
                          </h3>
                        </div>
                      </div>
                      
                      <motion.button
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        onClick={() => setExpandedProject(isExpanded ? null : project.id)}
                        className="flex-shrink-0 w-10 h-10 bg-white/5 rounded-lg flex items-center justify-center hover:bg-white/10 transition-colors duration-200"
                      >
                        {isExpanded ? (
                          <ChevronUp className="w-5 h-5 text-white" />
                        ) : (
                          <ChevronDown className="w-5 h-5 text-white" />
                        )}
                      </motion.button>
                    </div>

                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <span className="text-sm font-semibold text-red-400 uppercase tracking-wide">Problem</span>
                        <p className="text-gray-400 mt-2 leading-relaxed">{project.problem}</p>
                      </div>
                      <div>
                        <span className="text-sm font-semibold text-green-400 uppercase tracking-wide">Solution</span>
                        <p className="text-gray-300 mt-2 leading-relaxed">{project.solution}</p>
                      </div>
                    </div>

                    <motion.div
                      initial={false}
                      animate={{ height: isExpanded ? 'auto' : 0, opacity: isExpanded ? 1 : 0 }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden"
                    >
                      <div className="mt-8 pt-8 border-t border-white/10 space-y-6">
                        <div>
                          <span className="text-sm font-semibold text-blue-400 uppercase tracking-wide mb-4 block">Working Explanation</span>
                          <div className="space-y-3">
                            {project.workflow.map((step, idx) => (
                              <div key={idx} className="flex items-start space-x-3">
                                <span className="flex-shrink-0 w-6 h-6 bg-blue-500/20 text-blue-400 rounded-full flex items-center justify-center text-xs font-bold">
                                  {idx + 1}
                                </span>
                                <p className="text-gray-300 leading-relaxed">{step}</p>
                              </div>
                            ))}
                          </div>
                        </div>

                        <div>
                          <span className="text-sm font-semibold text-purple-400 uppercase tracking-wide mb-4 block">Result</span>
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                            {project.results.map((result, idx) => (
                              <div key={idx} className="flex items-start space-x-2 bg-white/5 rounded-lg p-3">
                                <span className="text-green-400 mt-0.5">✓</span>
                                <span className="text-gray-300">{result}</span>
                              </div>
                            ))}
                          </div>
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

export default FeaturedProjectsSection;
