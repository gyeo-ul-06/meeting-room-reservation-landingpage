
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const ProblemSolution: React.FC = () => {
  const [activeTab, setActiveTab] = useState(0);

  const roomList = [
    { 
      name: "미팅룸 A", 
      type: "Focus",
      desc: "집중이 필요한 개인 공부나 상담을 위한 조용한 독방입니다. 스탠바이미가 지원되어 효율적인 자료 공유가 가능합니다.", 
      shape: "rounded-[40%_60%_70%_30%/40%_40%_60%_60%]",
      color: "from-blue-600 to-brand",
      icon: "fa-crosshairs",
      tags: ["#스탠바이미지원", "#냉난방완비", "#콘센트확보"]
    },
    { 
      name: "미팅룸 B", 
      type: "Team",
      desc: "빠른 의사결정이 필요한 소규모 팀을 위한 효율적인 공간입니다. TV 지원으로 팀원들과 함께 화면을 보며 협업하세요.", 
      shape: "rounded-[60%_40%_30%_70%/60%_30%_70%_40%]",
      color: "from-indigo-600 to-purple-600",
      icon: "fa-users",
      tags: ["#TV지원", "#냉난방완비", "#콘센트확보"]
    },
    { 
      name: "미팅룸 C", 
      type: "Co-work",
      desc: "자유로운 분위기에서 아이디어를 나누기 좋은 개방형 협업 공간입니다. 프로젝터를 통해 대화면으로 시각적인 소통을 지원합니다.", 
      shape: "rounded-[50%_50%_20%_80%/20%_80%_20%_80%]",
      color: "from-emerald-500 to-teal-600",
      icon: "fa-lightbulb",
      tags: ["#프로젝터지원", "#냉난방완비", "#콘센트확보"]
    },
    { 
      name: "미팅룸 D", 
      type: "Studio",
      desc: "다양한 활동과 시연에 적합한 공간입니다. 프로젝터 시설을 갖추고 있어 프레젠테이션 연습에도 좋습니다.", 
      shape: "rounded-[30%_70%_70%_30%/50%_60%_40%_50%]",
      color: "from-orange-500 to-red-600",
      icon: "fa-video",
      tags: ["#프로젝터지원", "#냉난방완비", "#콘센트확보"]
    },
    { 
      name: "포럼", 
      type: "Event",
      desc: "가장 넓고 개방적이며, 창의적인 대규모 워크숍이나 발표가 가능한 장소입니다. 모든 인원을 수용할 수 있는 쾌적한 환경을 제공합니다.", 
      shape: "rounded-[30%_70%_40%_60%/50%_60%_40%_50%]",
      color: "from-cyan-500 to-blue-500",
      icon: "fa-comments",
      tags: ["#냉난방완비", "#콘센트확보", "#대규모수용"]
    }
  ];

  return (
    <section id="features" className="py-12 px-6 relative">
      <div className="max-w-5xl mx-auto glass-panel rounded-[2.5rem] p-4 md:p-8 border-white/5 shadow-2xl overflow-hidden">
        <div className="flex flex-col md:flex-row gap-8 items-center">
          
          {/* Left: Tab Selectors */}
          <div className="w-full md:w-1/3 flex flex-row md:flex-col gap-2 overflow-x-auto md:overflow-visible pb-2 md:pb-0 scrollbar-hide">
            {roomList.map((room, i) => (
              <button
                key={i}
                onClick={() => setActiveTab(i)}
                className={`flex-none md:flex-1 text-left px-6 py-4 rounded-2xl transition-all duration-300 flex items-center justify-between group min-w-[140px] md:min-w-0 ${
                  activeTab === i 
                  ? 'bg-brand text-white shadow-lg shadow-brand/20' 
                  : 'hover:bg-white/5 text-gray-500'
                }`}
              >
                <div>
                  <p className={`text-[10px] font-black uppercase tracking-tighter mb-0.5 ${activeTab === i ? 'text-blue-200' : 'text-gray-600'}`}>
                    {room.type}
                  </p>
                  <h4 className="font-bold text-sm md:text-base">{room.name}</h4>
                </div>
                <i className={`hidden md:block fas fa-chevron-right text-xs transition-transform ${activeTab === i ? 'translate-x-0 opacity-100' : '-translate-x-2 opacity-0'}`}></i>
              </button>
            ))}
          </div>

          {/* Right: Content Display */}
          <div className="w-full md:w-2/3 h-auto md:min-h-[280px] relative flex items-center justify-center py-4">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.4 }}
                className="flex flex-col sm:flex-row items-center gap-8 w-full"
              >
                {/* Visual Blob */}
                <div className={`shrink-0 w-32 h-32 md:w-44 md:h-44 ${roomList[activeTab].shape} bg-gradient-to-br ${roomList[activeTab].color} items-center justify-center shadow-inner relative overflow-hidden flex`}>
                   <i className={`fas ${roomList[activeTab].icon} text-white text-3xl md:text-5xl opacity-30`}></i>
                   <div className="absolute inset-0 bg-white/10 backdrop-blur-[2px]"></div>
                   <i className={`fas ${roomList[activeTab].icon} text-white text-3xl md:text-5xl relative z-10`}></i>
                </div>

                {/* Text Description */}
                <div className="flex-1 text-center sm:text-left">
                  <h3 className="text-2xl md:text-4xl font-black mb-4">{roomList[activeTab].name}</h3>
                  <p className="text-gray-400 text-sm md:text-base leading-relaxed">
                    {roomList[activeTab].desc}
                  </p>
                  <div className="mt-6 flex flex-wrap justify-center sm:justify-start gap-2">
                    {roomList[activeTab].tags.map((tag, idx) => (
                      <span key={idx} className="px-3 py-1 bg-white/5 rounded-full text-[10px] text-gray-400 border border-white/5">{tag}</span>
                    ))}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

        </div>
      </div>
    </section>
  );
};

export default ProblemSolution;
