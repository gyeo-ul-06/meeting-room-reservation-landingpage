
import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ProblemSolution from './components/ProblemSolution';
import StepFlow from './components/StepFlow';
import Features from './components/Features';
import CTA from './components/CTA';
import Footer from './components/Footer';

const App: React.FC = () => {
  return (
    <div className="min-h-screen stripe-gradient selection:bg-brand/30 selection:text-white">
      <Navbar />
      <main>
        <Hero />
        <Features /> {/* 문제-해결 섹션 */}
        <ProblemSolution />
        <StepFlow />
        <CTA />
      </main>
      <Footer />
    </div>
  );
};

export default App;
