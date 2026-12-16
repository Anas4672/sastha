import React, { useEffect, useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Courses from './components/Courses';
import CollegeZones from './components/CollegeZones';
import WhyChooseUs from './components/WhyChooseUs';
import HowItWorks from './components/HowItWorks';
import ConstructionSection from './components/ConstructionSection';
import Testimonials from './components/Testimonials';
import FaqAccordion from './components/FaqAccordion';
import EnquiryForm from './components/EnquiryForm';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import MobileFloatBar from './components/MobileFloatBar';

function scrollToCurrentHash(behavior = 'auto') {
  const hash = window.location.hash;
  if (!hash || hash === '#') return;
  const targetId = decodeURIComponent(hash.slice(1));
  const target = document.getElementById(targetId);
  if (target) {
    target.scrollIntoView({ behavior, block: 'start' });
  }
}

export default function App() {
  const [selectedCity, setSelectedCity] = useState('');

  useEffect(() => {
    // Scroll to deep-linked anchor (#enquiry, #courses, etc.) after React mounts
    const timer = window.setTimeout(() => scrollToCurrentHash('auto'), 40);
    const onHashChange = () => scrollToCurrentHash('smooth');
    window.addEventListener('hashchange', onHashChange);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('hashchange', onHashChange);
    };
  }, []);

  return (
    <>
      <a className="skip-link" href="#main-content">Skip to main content</a>
      <Header />
      <main id="main-content">
        <Hero />
        <Courses />
        <CollegeZones onSelectZone={setSelectedCity} />
        <WhyChooseUs />
        <HowItWorks />
        <ConstructionSection />
        <Testimonials />
        <FaqAccordion />
        <EnquiryForm selectedCity={selectedCity} onCityChange={setSelectedCity} />
        <ContactSection />
      </main>
      <Footer onSelectZone={setSelectedCity} />
      <MobileFloatBar />
    </>
  );
}
