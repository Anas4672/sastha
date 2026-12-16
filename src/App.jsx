import React, { useState } from 'react';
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

export default function App() {
  const [selectedCity, setSelectedCity] = useState('');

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
