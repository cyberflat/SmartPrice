
import React from 'react';
import { SalePrediction } from '../types';

interface PredictionSectionProps {
  prediction: SalePrediction;
}

const PredictionSection: React.FC<PredictionSectionProps> = ({ prediction }) => {
  const isBuy = prediction.recommendation === 'BUY_NOW';

  return (
    <div className={`rounded-2xl p-6 h-full flex flex-col justify-between ${isBuy ? 'bg-emerald-50 border border-emerald-100' : 'bg-amber-50 border border-amber-100'}`}>
      <div>
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-bold text-slate-800 text-lg uppercase tracking-tight">시장 분석 및 예측</h3>
          <div className={`p-2 rounded-lg ${isBuy ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'}`}>
            <i className={`fas ${isBuy ? 'fa-shopping-cart' : 'fa-hourglass-half'}`}></i>
          </div>
        </div>
        
        <div className={`text-3xl font-black mb-4 ${isBuy ? 'text-emerald-600' : 'text-amber-600'}`}>
          {isBuy ? '지금 구매 추천' : '구매 대기 권장'}
        </div>

        <p className="text-slate-600 leading-relaxed text-sm mb-6">
          {prediction.explanation}
        </p>
      </div>

      <div className="space-y-3">
        {prediction.expectedSaleTiming && (
          <div className="flex items-center justify-between text-xs bg-white/50 p-2 rounded-lg">
            <span className="font-semibold text-slate-500">다음 예상 세일:</span>
            <span className="text-slate-800 font-bold">{prediction.expectedSaleTiming}</span>
          </div>
        )}
        {prediction.expectedDiscountRange && (
          <div className="flex items-center justify-between text-xs bg-white/50 p-2 rounded-lg">
            <span className="font-semibold text-slate-500">예상 추가 할인:</span>
            <span className="text-slate-800 font-bold">{prediction.expectedDiscountRange}</span>
          </div>
        )}
      </div>
    </div>
  );
};

export default PredictionSection;
