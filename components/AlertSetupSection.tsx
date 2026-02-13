
import React from 'react';
import { TrackerStep } from '../types';

interface AlertSetupSectionProps {
  steps: TrackerStep[];
}

const AlertSetupSection: React.FC<AlertSetupSectionProps> = ({ steps }) => {
  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6">
      <h3 className="text-xl font-bold text-slate-800 mb-6 flex items-center gap-2">
        <i className="fas fa-bell text-indigo-500"></i>
        가격 추적 및 알림 설정 가이드
      </h3>
      <div className="space-y-6">
        {steps.map((step, idx) => (
          <div key={idx} className="flex gap-4">
            <div className="flex-shrink-0 w-8 h-8 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center font-bold text-sm">
              {idx + 1}
            </div>
            <div>
              <h4 className="font-bold text-slate-900 text-sm mb-1">{step.step}</h4>
              <p className="text-xs text-slate-500 leading-relaxed">{step.description}</p>
            </div>
          </div>
        ))}
      </div>
      <div className="mt-8 p-4 bg-indigo-50 rounded-xl border border-indigo-100 flex items-start gap-3">
        <i className="fas fa-lightbulb text-amber-500 mt-1"></i>
        <div className="text-xs text-indigo-800 leading-relaxed">
          <span className="font-bold">전문가 팁:</span> 다나와, 에누리 같은 국내 가격 비교 사이트와 해외 직구를 위한 CamelCamelCamel 등을 병행 활용하면 가장 저렴한 타이밍을 놓치지 않습니다.
        </div>
      </div>
    </div>
  );
};

export default AlertSetupSection;
