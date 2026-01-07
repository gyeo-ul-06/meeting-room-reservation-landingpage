
import React from 'react';
import { motion } from 'framer-motion';

const Navbar: React.FC = () => {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <motion.nav 
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="fixed top-0 left-0 right-0 z-50 py-6 px-6"
    >
      <div className="max-w-7xl mx-auto glass-panel rounded-full px-8 py-4 flex items-center justify-between border border-white/5 shadow-2xl">
        <div 
          className="flex items-center gap-2 group cursor-pointer" 
          onClick={() => window.scrollTo({top: 0, behavior: 'smooth'})}
        >
          <div className="w-8 h-8 bg-brand rounded-lg flex items-center justify-center shadow-lg shadow-brand/20">
            <i className="fas fa-book-open text-white text-xs"></i>
          </div>
          <span className="text-xl font-bold tracking-tighter">꾸북</span>
        </div>
        
        <div className="hidden md:flex items-center gap-10 text-sm font-medium text-gray-400">
          <button 
            onClick={() => scrollToSection('features')} 
            className="hover:text-white transition-colors cursor-pointer"
          >
            공간 안내
          </button>
          <button 
            onClick={() => scrollToSection('process')} 
            className="hover:text-white transition-colors cursor-pointer"
          >
            예약 과정
          </button>
          <button 
            onClick={() => scrollToSection('support')} 
            className="hover:text-white transition-colors cursor-pointer"
          >
            지원
          </button>
        </div>

        <button className="bg-white text-black px-6 py-2 rounded-full text-sm font-bold hover:bg-gray-200 transition-all shadow-xl">
          로그인
        </button>
      </div>
    </motion.nav>
  );
};

export default Navbar;
