
import React from 'react';
import { motion } from 'framer-motion';

const CTA: React.FC = () => {
  return (
    <section className="py-32 px-6 relative overflow-hidden text-center">
      {/* Subtle Ambient light */}
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-brand/5 rounded-full blur-[100px] -z-10"></div>

      <div className="max-w-3xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
        >
          <h2 className="text-4xl md:text-6xl font-black leading-tight tracking-tighter mb-8">
            공간이 필요한 순간,<br/>
            <span className="text-brand">꾸북</span>과 함께하세요
          </h2>
          
          <p className="text-base text-gray-400 mb-12 max-w-md mx-auto leading-relaxed">
            더 이상 빈 강의실을 찾아 헤매지 마세요.<br/>
            가장 직관적인 방법으로 몰입의 시간을 예약하세요.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-5">
            <motion.button 
              whileHover={{ y: -3, backgroundColor: '#005be6' }}
              whileTap={{ scale: 0.98 }}
              className="px-8 py-4 rounded-xl bg-brand text-white text-base font-bold transition-all min-w-[180px]"
            >
              지금 예약하기
            </motion.button>
            
            <motion.button 
              whileHover={{ y: -3, backgroundColor: 'rgba(255,255,255,0.05)' }}
              className="px-8 py-4 rounded-xl border border-white/10 text-white text-base font-bold transition-all min-w-[180px]"
            >
              이용 가이드
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default CTA;
