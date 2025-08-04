import { useEffect } from 'react';
import Navbar from '@/components/Navbar';
import HeroSection from '@/components/HeroSection';
import AboutSection from '@/components/AboutSection';
import LookbookSection from '@/components/LookbookSection';
import ProcessSection from '@/components/ProcessSection';
import CustomizeSection from '@/components/CustomizeSection';
import PricingSection from '@/components/PricingSection';
import TestimonialsSection from '@/components/TestimonialsSection';
import ContactSection from '@/components/ContactSection';

const Index = () => {
  useEffect(() => {
    // Parallax scroll effect
    const handleScroll = () => {
      const scrolled = window.pageYOffset;
      const parallaxElements = document.querySelectorAll('.parallax-slow');
      const parallaxElementsFast = document.querySelectorAll('.parallax-fast');
      
      parallaxElements.forEach((element) => {
        const speed = 0.5;
        const yPos = -(scrolled * speed);
        (element as HTMLElement).style.setProperty('--parallax-offset-slow', `${yPos}px`);
      });
      
      parallaxElementsFast.forEach((element) => {
        const speed = 0.8;
        const yPos = -(scrolled * speed);
        (element as HTMLElement).style.setProperty('--parallax-offset-fast', `${yPos}px`);
      });
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen">
      <Navbar />
      
      {/* Add proper section wrappers with IDs that match navbar links */}
      <section id="hero" className="scroll-section">
        <HeroSection />
      </section>
      
      <section id="about" className="scroll-section">
        <AboutSection />
      </section>
      
      <section id="lookbook" className="scroll-section">
        <LookbookSection />
      </section>
      
      <section id="process" className="scroll-section">
        <ProcessSection />
      </section>
      
      <section id="customize" className="scroll-section">
        <CustomizeSection />
      </section>
      
      <section id="pricing" className="scroll-section">
        <PricingSection />
      </section>
      
      <section id="testimonials" className="scroll-section">
        <TestimonialsSection />
      </section>
      
      <section id="contact" className="scroll-section">
        <ContactSection />
      </section>

      <style jsx>{`
        .scroll-section {
          scroll-margin-top: 80px; /* Accounts for fixed navbar height */
        }
        
        /* Smooth scrolling for the entire page */
        html {
          scroll-behavior: smooth;
        }
        
        /* Optional: Add some visual debugging to see section boundaries */
        .scroll-section {
          position: relative;
        }
        
        /* Ensure sections are properly spaced */
        .scroll-section:not(:first-child) {
          margin-top: 0;
        }
      `}</style>
    </div>
  );
};

export default Index;