import { Hero } from '../components/Hero';
import { About } from '../components/About';
import { ProductsPlatforms } from '../components/ProductsPlatforms';
import { AIIntelligentSystems } from '../components/AIIntelligentSystems';
import { RegulatoryCompliance } from '../components/RegulatoryCompliance';
import { ValueProposition } from '../components/ValueProposition';
import { ProblemApproach } from '../components/ProblemApproach';
import { ProductThinking } from '../components/ProductThinking';
import { Experience } from '../components/Experience';
import { Skills } from '../components/Skills';
import { Journey } from '../components/Journey';
import { Testimonials } from '../components/Testimonials';
import { Contact } from '../components/Contact';
import { LanguageToggle } from '../components/LanguageToggle';

export function Home() {
  return (
    <div className="min-h-screen bg-background">
      <LanguageToggle />
      <Hero />
      <About />
      <ProductsPlatforms />
      <AIIntelligentSystems />
      <RegulatoryCompliance />
      <ProblemApproach />
      <ValueProposition />
      <ProductThinking />
      <Experience />
      <Skills />
      <Journey />
      <Testimonials />
      <Contact />
    </div>
  );
}
