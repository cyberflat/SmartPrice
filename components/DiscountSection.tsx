
import React from 'react';
import { DiscountInfo } from '../types';

interface DiscountSectionProps {
  discounts: DiscountInfo[];
}

const DiscountSection: React.FC<DiscountSectionProps> = ({ discounts }) => {
  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6">
      <h3 className="text-xl font-bold text-slate-800 mb-6 flex items-center gap-2">
        <i className="fas fa-ticket-alt text-rose-500"></i>
        숨겨진 할인 및 추가 혜택
      </h3>
      <div className="space-y-4">
        {discounts.length > 0 ? (
          discounts.map((discount, idx) => (
            <div key={idx} className="group p-4 rounded-xl border border-slate-100 bg-slate-50 hover:bg-white hover:border-indigo-200 hover:shadow-md transition-all">
              <div className="flex justify-between items-start mb-2">
                <span className="font-bold text-slate-900 group-hover:text-indigo-600">{discount.benefit}</span>
                <span className="bg-rose-100 text-rose-600 text-xs font-bold px-2 py-1 rounded">-{discount.discountAmount}</span>
              </div>
              <p className="text-sm text-slate-500 mb-3">{discount.howToApply}</p>
              <div className="flex justify-between items-center pt-3 border-t border-slate-100">
                <span className="text-xs text-slate-400">유효 기간: {discount.expiry}</span>
                <span className="text-sm font-semibold text-slate-900">최종 체감가: {discount.finalEffectivePrice}</span>
              </div>
            </div>
          ))
        ) : (
          <div className="text-center py-8 text-slate-400">
            <i className="fas fa-search mb-2 text-2xl"></i>
            <p>현재 적용 가능한 특별 할인 정보를 찾을 수 없습니다.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default DiscountSection;
