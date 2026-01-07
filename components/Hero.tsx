
import React from 'react';
import { motion } from 'framer-motion';

const Hero: React.FC = () => {
  const scrollToProcess = () => {
    const element = document.getElementById('process');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative pt-40 pb-12 overflow-hidden flex flex-col items-center">
      {/* Background Ambience */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-[400px] h-[400px] bg-brand/10 blur-[100px] rounded-full"></div>
      </div>

      <div className="max-w-4xl mx-auto px-6 w-full relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="inline-block px-4 py-1.5 glass-panel rounded-full text-brand text-[10px] font-black tracking-widest uppercase mb-6 border border-brand/20">
            SIMPLE RESERVATION
          </span>
          <h1 className="text-4xl md:text-7xl font-black leading-[1.1] tracking-tight mb-8">
            복잡한 예약은 그만,<br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand to-purple-400 text-shadow-sm">꾸북으로 한 번에</span>
          </h1>
          <p className="text-base md:text-lg text-gray-400 max-w-xl mx-auto mb-10 font-medium leading-relaxed">
            거꾸로캠퍼스 학생들을 위한 직관적인 공간 예약 서비스.<br/>
            회의실부터 포럼까지, 탭 몇 번으로 끝내세요.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <motion.button 
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={scrollToProcess}
              className="bg-brand text-white px-10 py-4 rounded-2xl text-lg font-bold shadow-xl transition-all"
            >
              지금 예약하기
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
