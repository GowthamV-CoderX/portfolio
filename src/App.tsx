import React from 'react';
import { Navbar } from './components/layout/Navbar';
import { Hero } from './components/sections/Hero';
import { Projects } from './components/sections/Projects';
import { MLEngineering } from './components/sections/MLEngineering';
import { TechStack } from './components/sections/TechStack';
import { About } from './components/sections/About';
import { Trajectory } from './components/sections/Trajectory';
import { CodeProof } from './components/sections/CodeProof';
import { Contact } from './components/sections/Contact';
import { Footer } from './components/layout/Footer';

export const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-background text-text-primary flex flex-col selection:bg-accent/20 selection:text-accent">
      {/* Navigation Header */}
      <Navbar />

      {/* Main Content Sections */}
      <main className="flex-grow">
        <Hero />
        <Projects />
        <MLEngineering />
        <TechStack />
        <About />
        <Trajectory />
        <CodeProof />
        <Contact />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default App;
