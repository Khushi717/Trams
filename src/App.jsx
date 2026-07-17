import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import SectionTomorrow from './components/SectionTomorrow';
import SectionProgress from './components/SectionProgress';
import SectionOffer from './components/SectionOffer';
import SectionTestimonials from './components/SectionTestimonials';
import SectionSubscribe from './components/SectionSubscribe';
import Footer from './components/Footer';

function App() {
  return (
    <>
      {/* Premium Navigation Header */}
      <Header />

      <main>
        {/* Hero Section with Floating Avatars */}
        <Hero />

        {/* Section 1: Philosophy - Tomorrow should be better than today */}
        <SectionTomorrow />

        {/* Section 2: Impact - See how we can help you progress */}
        <SectionProgress />

        {/* Section 3: Offerings - What we can offer you! */}
        <SectionOffer />

        {/* Section 4: Reviews - What our customer says About Us */}
        <SectionTestimonials />

        {/* Section 5: Newsletter - Subscribe to our newsletter */}
        <SectionSubscribe />
      </main>

      {/* Footer Details */}
      <Footer />
    </>
  );
}

export default App;
