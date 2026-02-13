
import React from 'react';
import { AlternativeProduct } from '../types';

interface AlternativesSectionProps {
  alternatives: AlternativeProduct[];
}

const AlternativesSection: React.FC<AlternativesSectionProps> = ({ alternatives }) => {
  return (
    <div className="mt-12">
      <h3 className="text-2xl font-bold text-slate-800 mb-8 flex items-center gap-3">
        <i className="fas fa-balance-scale text-indigo-500"></i>
        전문가 추천 가성비 대안 제품
      </h3>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {alternatives.map((alt, idx) => (
          <div key={idx} className="bg-white rounded-2xl border border-slate-200 p-6 flex flex-col shadow-sm hover:shadow-lg transition-all duration-300">
            <div className="flex justify-between items-start mb-4">
              <h4 className="font-bold text-slate-900 text-lg pr-4">{alt.name}</h4>
              <span className="text-indigo-600 font-bold bg-indigo-50 px-2 py-1 rounded text-sm">{alt.averagePrice}</span>
            </div>
            
            <p className="text-sm text-slate-600 mb-4 bg-slate-50 p-3 rounded-lg border-l-4 border-indigo-400">
              <span className="font-bold block text-slate-800 mb-1">전문가 비교 분석:</span>
              {alt.vsOriginal}
            </p>

            <div className="mb-4 flex-1">
              <div className="mb-3">
                <span className="text-xs font-bold text-emerald-600 uppercase mb-1 block">주요 장점</span>
                <ul className="text-xs text-slate-500 space-y-1">
                  {alt.pros.map((pro, i) => (
                    <li key={i} className="flex items-center gap-2">
                      <i className="fas fa-check-circle text-emerald-400"></i>
                      {pro}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <span className="text-xs font-bold text-rose-600 uppercase mb-1 block">고려해야 할 단점</span>
                <ul className="text-xs text-slate-500 space-y-1">
                  {alt.cons.map((con, i) => (
                    <li key={i} className="flex items-center gap-2">
                      <i className="fas fa-minus-circle text-rose-400"></i>
                      {con}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="pt-4 border-t border-slate-100 mt-auto">
              <span className="text-[10px] font-bold text-slate-400 uppercase block mb-1">추천 대상</span>
              <p className="text-xs font-medium text-slate-700">{alt.recommendedFor}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AlternativesSection;
