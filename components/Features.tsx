
import React from 'react';
import { motion } from 'framer-motion';

const Features: React.FC = () => {
  const painPoints = [
    { 
      problem: "빈 강의실 찾아 삼만리", 
      solution: "실시간 공간 현황 한눈에 확인",
      icon: "fa-search-location"
    },
    { 
      problem: "종이에 적는 수동 예약", 
      solution: "탭 몇 번으로 끝나는 디지털 예약",
      icon: "fa-file-signature"
    },
    { 
      problem: "중복 예약으로 인한 갈등", 
      solution: "명확한 시간 점유 및 자동 방지",
      icon: "fa-calendar-times"
    }
  ];

  return (
    <section id="features-intro" className="py-16 px-6 relative">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-12">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-3xl md:text-5xl font-black mb-4"
          >
            예약의 모든 과정을 간결하게
          </motion.h2>
          <p className="text-gray-400 text-sm md:text-base">꾸북은 학생들의 불필요한 고민을 해결해 드립니다.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {painPoints.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="glass-panel p-6 rounded-[2rem] border-white/5 flex flex-col items-center text-center group hover:bg-white/5 transition-all"
            >
              <div className="w-12 h-12 bg-white/5 rounded-2xl flex items-center justify-center mb-4 group-hover:text-brand group-hover:scale-110 transition-all">
                <i className={`fas ${item.icon} text-xl`}></i>
              </div>
              <p className="text-xs text-red-400/60 line-through mb-1 font-medium">{item.problem}</p>
              <h4 className="text-base font-bold text-white leading-snug">{item.solution}</h4>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
