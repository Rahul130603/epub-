import React from 'react';
import Navbar from './components/Navbar.jsx';
import CtaFooter from './sections/CtaFooter.jsx';
import EcosystemSection from './sections/EcosystemSection.jsx';
import EditionsSection from './sections/EditionsSection.jsx';
import EngineSection from './sections/EngineSection.jsx';
import FaqSection from './sections/FaqSection.jsx';
import HeroSection from './sections/HeroSection.jsx';
import WorkflowSection from './sections/WorkflowSection.jsx';

export default function App() {
  return (
    <>
      <a className="skip-link" href="#workbench">
        Skip to main content
      </a>

      <Navbar />

      <main>
        <HeroSection />
        <WorkflowSection />
        <EngineSection />
        <EditionsSection />
        <EcosystemSection />
        <FaqSection />
      </main>

      <CtaFooter />
    </>
  );
}
