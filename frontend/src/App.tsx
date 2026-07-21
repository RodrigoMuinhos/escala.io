import React, { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Problem from './components/Problem';
import HowItWorks from './components/HowItWorks';
import ProfessionalApp from './components/ProfessionalApp';
import CompanyPlatform from './components/CompanyPlatform';
import Features from './components/Features';
import TestimonialsAndFAQ from './components/TestimonialsAndFAQ';
import CTASection from './components/CTASection';
import Footer from './components/Footer';
import DemoModal from './components/DemoModal';
import PresentationSimulator from './components/PresentationSimulator';
import ProfessionalSimulatorModal from './components/ProfessionalSimulatorModal';
import { Laptop, Smartphone, Sparkles } from 'lucide-react';

export default function App() {
  const [isDemoOpen, setIsDemoOpen] = useState(false);
  const [isSimulatorOpen, setIsSimulatorOpen] = useState(false);
  const [isProfessionalSimulatorOpen, setIsProfessionalSimulatorOpen] = useState(false);

  const handleOpenDemo = () => setIsDemoOpen(true);
  const handleCloseDemo = () => setIsDemoOpen(false);

  const handleOpenSimulator = () => setIsSimulatorOpen(true);
  const handleCloseSimulator = () => setIsSimulatorOpen(false);

  const handleOpenProfessionalSimulator = () => setIsProfessionalSimulatorOpen(true);
  const handleCloseProfessionalSimulator = () => setIsProfessionalSimulatorOpen(false);

  return (
    <div className="relative min-h-screen bg-white text-slate-900 selection:bg-brand-light/30 selection:text-brand-dark" id="app-root-container">
      {/* 1. Header Navigation */}
      <Header 
        onOpenDemo={handleOpenDemo} 
        onOpenSimulator={handleOpenSimulator} 
        onOpenProfessionalSimulator={handleOpenProfessionalSimulator} 
      />

      {/* 2. Hero Section */}
      <Hero 
        onOpenDemo={handleOpenDemo} 
        onOpenSimulator={handleOpenSimulator} 
        onOpenProfessionalSimulator={handleOpenProfessionalSimulator} 
      />

      {/* 3. The Problem with chart */}
      <Problem />

      {/* 4. How It Works Timeline */}
      <HowItWorks />

      {/* 5. Company dashboard */}
      <CompanyPlatform onOpenSimulator={handleOpenSimulator} />

      {/* 6. Professional app */}
      <ProfessionalApp />

      {/* 7. Core features */}
      <Features />

      {/* 8. FAQ */}
      <TestimonialsAndFAQ />

      {/* 9. CTA */}
      <CTASection onOpenDemo={handleOpenDemo} />

      {/* 16. Structural Footer */}
      <Footer onOpenDemo={handleOpenDemo} />



      {/* 17. Interactive Presentations Scheduling Modal */}
      <DemoModal isOpen={isDemoOpen} onClose={handleCloseDemo} />

      {/* 18. Desktop Administration Simulation Sandbox Overlay */}
      <PresentationSimulator isOpen={isSimulatorOpen} onClose={handleCloseSimulator} />

      {/* 19. Dedicated Mobile Diarista App Simulator Overlay */}
      <ProfessionalSimulatorModal isOpen={isProfessionalSimulatorOpen} onClose={handleCloseProfessionalSimulator} />
    </div>
  );
}
