
import React from 'react';
import { motion } from 'framer-motion';

const StepFlow: React.FC = () => {
  const steps = [
    { title: "로그인", desc: "구글로 1초 만에 시작", icon: "fa-user-shield", x: "-15%", y: "0" },
    { title: "별명 설정", desc: "나를 알리는 개성", icon: "fa-signature", x: "15%", y: "20px" },
    { title: "공간 선택", desc: "몰입을 위한 한 걸음", icon: "fa-door-open", x: "-10%", y: "40px" },
    { title: "예약 완료", desc: "이제 집중할 시간", icon: "fa-clock", x: "10%", y: "60px" }
  ];

  return (
    <section id="process" className="py-24 px-6 relative">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-24">
          <h2 className="text-3xl md:text-5xl font-black mb-4 italic tracking-tight">Flow of Focus</h2>
          <p className="text-gray-500 text-sm">끊김 없는 경험, 물 흐르듯 이어지는 예약 시스템</p>
        </div>

        <div className="relative flex flex-col items-center">
          {/* Animated SVG Path for connection */}
          <svg className="absolute top-0 w-full h-full pointer-events-none opacity-10" viewBox="0 0 400 500" fill="none">
            <motion.path
              d="M200,0 C250,80 150,160 200,240 C250,320 150,400 200,480"
              stroke="url(#gradient)"
              strokeWidth="2"
              initial={{ pathLength: 0 }}
              whileInView={{ pathLength: 1 }}
              transition={{ duration: 1.5 }}
            />
            <defs>
              <linearGradient id="gradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#004EBF" />
                <stop offset="100%" stopColor="#9333ea" />
              </linearGradient>
            </defs>
          </svg>

          {steps.map((step, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: i % 2 === 0 ? -60 : 60 }}
              whileInView={{ opacity: 1, x: step.x }}
              viewport={{ once: true }}
              style={{ marginTop: i === 0 ? 0 : step.y }}
              className="relative z-10 flex items-center gap-4 group mb-12"
            >
              <div className="w-14 h-14 rounded-2xl bg-brand rotate-6 group-hover:rotate-0 transition-transform duration-500 flex items-center justify-center text-white text-xl shadow-xl">
                <i className={`fas ${step.icon}`}></i>
              </div>
              <div className="glass-panel p-4 rounded-2xl border-brand/20 backdrop-blur-xl max-w-[180px]">
                <div className="text-brand font-black text-[9px] mb-0.5 uppercase tracking-tighter">Step 0{i+1}</div>
                <h4 className="text-base font-bold text-white mb-1">{step.title}</h4>
                <p className="text-gray-500 text-[10px] leading-relaxed">{step.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default StepFlow;
