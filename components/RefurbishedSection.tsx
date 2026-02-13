
import React from 'react';
import { RefurbishedInfo } from '../types';

interface RefurbishedSectionProps {
  items: RefurbishedInfo[];
}

const RefurbishedSection: React.FC<RefurbishedSectionProps> = ({ items }) => {
  return (
    <div className="bg-indigo-900 rounded-3xl p-8 text-white relative overflow-hidden">
      <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl"></div>
      
      <div className="relative z-10">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h3 className="text-2xl font-bold flex items-center gap-3 mb-2">
              <i className="fas fa-recycle text-emerald-400"></i>
              리퍼브 및 오픈박스 특가 상품
            </h3>
            <p className="text-indigo-200 text-sm">검증된 리퍼브 상품으로 최대 40% 이상 절약해 보세요.</p>
          </div>
          <div className="bg-emerald-500/20 text-emerald-400 px-4 py-2 rounded-xl border border-emerald-500/30 text-sm font-bold">
            스마트 절약 픽
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {items.map((item, idx) => (
            <div key={idx} className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-6 hover:bg-white/15 transition group">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h4 className="font-bold text-lg mb-1">{item.store}</h4>
                  <span className={`text-xs px-2 py-0.5 rounded-full font-bold uppercase ${
                    item.condition.toLowerCase().includes('a') || item.condition.includes('최상') 
                    ? 'bg-emerald-500 text-white' : 'bg-amber-500 text-white'
                  }`}>
                    {item.condition}
                  </span>
                </div>
                <div className="text-right">
                  <div className="text-2xl font-black text-white">{item.price}</div>
                  <div className="text-emerald-400 text-sm font-bold">{item.savings} 절약</div>
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-4 mb-4 text-sm text-indigo-100">
                <div className="flex items-center gap-2">
                  <i className="fas fa-shield-alt text-indigo-300"></i>
                  <span>보증: {item.warranty}</span>
                </div>
                <div className="flex items-center gap-2">
                  <i className="fas fa-info-circle text-indigo-300"></i>
                  <span>검증된 재고</span>
                </div>
              </div>

              <p className="text-indigo-200 text-xs mb-4">{item.details}</p>

              <button className="w-full py-3 bg-white text-indigo-900 font-bold rounded-xl hover:bg-indigo-50 transition flex items-center justify-center gap-2">
                재고 확인하기 <i className="fas fa-arrow-right text-xs"></i>
              </button>
            </div>
          ))}
          {items.length === 0 && (
            <div className="col-span-full py-12 text-center text-indigo-300 border-2 border-dashed border-white/20 rounded-3xl">
              현재 신뢰할 수 있는 쇼핑몰에서 해당 제품의 리퍼브 재고가 발견되지 않았습니다.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default RefurbishedSection;
