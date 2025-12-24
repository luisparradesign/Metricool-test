
import React from 'react';
import { Hero } from './components/Hero';
import { LinkedInStats } from './components/LinkedInStats';
import { AlgorithmDeepDive } from './components/AlgorithmDeepDive';
import { ContentMatrix } from './components/ContentMatrix';
import { PersonalBrandAI } from './components/PersonalBrandAI';
import { B2BSEO } from './components/B2BSEO';
import { CTASection } from './components/CTASection';
import { Navbar } from './components/Navbar';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-[#020617] text-white selection:bg-blue-500 selection:text-white">
      <Navbar />
      
      <main>
        <section id="inicio">
          <Hero />
        </section>

        <section id="metricas" className="py-20 bg-slate-900/50">
          <LinkedInStats />
        </section>

        <section id="algoritmo" className="py-20 border-y border-white/5">
          <AlgorithmDeepDive />
        </section>

        <section id="formatos" className="py-20 bg-tech-gradient">
          <ContentMatrix />
        </section>

        <section id="seo" className="py-20">
          <B2BSEO />
        </section>

        <section id="ia" className="py-20 bg-slate-900/30">
          <PersonalBrandAI />
        </section>

        <section id="contacto" className="py-20">
          <CTASection />
        </section>
      </main>

      <footer className="py-8 text-center text-slate-500 border-t border-white/5 text-sm uppercase tracking-widest">
        INFORME EXCLUSIVO LINKEDIN 2026 | METRICOOL × ALCALINK
      </footer>
    </div>
  );
};

export default App;
