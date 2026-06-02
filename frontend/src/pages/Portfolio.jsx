import React, { useEffect } from 'react';
import Header from '../components/Header';
import HeroSection from '../components/HeroSection';
import AboutSection from '../components/AboutSection';
import ServicesSection from '../components/ServicesSection';
import AIArchitectureSection from '../components/AIArchitectureSection';
import IndustrySolutionsSection from '../components/IndustrySolutionsSection';
import FeaturedProjectsSection from '../components/FeaturedProjectsSection';
import BusinessImpactSection from '../components/BusinessImpactSection';
import TechnologyEcosystemSection from '../components/TechnologyEcosystemSection';
import WorkProcessSection from '../components/WorkProcessSection';
import ContactSection from '../components/ContactSection';
import FinalCTASection from '../components/FinalCTASection';
import Footer from '../components/Footer';
import AIAssistant from '../components/AIAssistant';

const Portfolio = () => {
  useEffect(() => {
    document.documentElement.style.scrollBehavior = 'smooth';
    return () => {
      document.documentElement.style.scrollBehavior = 'auto';
    };
  }, []);

  return (
    <div className="relative min-h-screen bg-[#0A0A0A] text-white overflow-x-hidden">
      <Header />
      <HeroSection />
      <AboutSection />
      <ServicesSection />
      <AIArchitectureSection />
      <IndustrySolutionsSection />
      <FeaturedProjectsSection />
      <BusinessImpactSection />
      <TechnologyEcosystemSection />
      <WorkProcessSection />
      <ContactSection />
      <FinalCTASection />
      <Footer />
      <AIAssistant />
    </div>
  );
};

export default Portfolio;
