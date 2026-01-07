
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer id="support" className="pt-40 pb-20 px-6 border-t border-white/5">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-12 mb-20">
          <div className="col-span-2 md:col-span-1">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-6 h-6 bg-brand rounded flex items-center justify-center">
                <i className="fas fa-book-open text-white text-[10px]"></i>
              </div>
              {/* 'italic' 클래스 제거 */}
              <span className="text-lg font-bold tracking-tighter">꾸북</span>
            </div>
            <p className="text-gray-500 text-sm leading-relaxed">
              거꾸로캠퍼스 학생들의 협업과 몰입을 돕는<br/>스마트 공간 예약 시스템입니다.
            </p>
          </div>
          <div>
            <h5 className="text-white font-bold mb-6 text-sm">Product</h5>
            <ul className="space-y-4 text-gray-500 text-sm font-medium">
              <li><a href="#" className="hover:text-white transition-colors">Features</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Guide</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Changelog</a></li>
            </ul>
          </div>
          <div>
            <h5 className="text-white font-bold mb-6 text-sm">Support</h5>
            <ul className="space-y-4 text-gray-500 text-sm font-medium">
              <li><a href="#" className="hover:text-white transition-colors">Help Center</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Feedback</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Terms</a></li>
            </ul>
          </div>
          <div>
            <h5 className="text-white font-bold mb-6 text-sm">Contact</h5>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full glass-panel flex items-center justify-center text-gray-400 hover:text-white transition-all">
                <i className="fab fa-github"></i>
              </a>
              <a href="#" className="w-10 h-10 rounded-full glass-panel flex items-center justify-center text-gray-400 hover:text-white transition-all">
                <i className="fab fa-instagram"></i>
              </a>
            </div>
          </div>
        </div>
        <div className="pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-[12px] text-gray-600 font-medium">
          <p>© 2024 GGubook. Crafted for Geokkuro Campus.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Status</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
