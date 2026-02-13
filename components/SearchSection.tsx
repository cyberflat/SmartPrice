
import React, { useState } from 'react';

interface SearchSectionProps {
  onSearch: (name: string, price: string) => void;
  isLoading: boolean;
}

const SearchSection: React.FC<SearchSectionProps> = ({ onSearch, isLoading }) => {
  const [productName, setProductName] = useState('');
  const [targetPrice, setTargetPrice] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!productName.trim()) return;
    onSearch(productName, targetPrice);
  };

  return (
    <div className="bg-white p-6 md:p-8 rounded-3xl shadow-xl shadow-indigo-100/50 border border-indigo-50">
      <form onSubmit={handleSubmit} className="flex flex-col lg:flex-row gap-4">
        <div className="flex-1 relative">
          <i className="fas fa-box-open absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"></i>
          <input
            type="text"
            placeholder="제품명을 입력하세요 (예: 맥북 프로 M3, 아이폰 16 Pro, 소니 헤드폰)"
            className="w-full pl-12 pr-4 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all outline-none text-slate-800"
            value={productName}
            onChange={(e) => setProductName(e.target.value)}
            disabled={isLoading}
          />
        </div>
        <div className="lg:w-48 relative">
          <i className="fas fa-tag absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"></i>
          <input
            type="text"
            placeholder="목표 가격 (선택)"
            className="w-full pl-12 pr-4 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all outline-none text-slate-800"
            value={targetPrice}
            onChange={(e) => setTargetPrice(e.target.value)}
            disabled={isLoading}
          />
        </div>
        <button
          type="submit"
          disabled={isLoading || !productName}
          className="lg:w-auto px-8 py-4 bg-indigo-600 hover:bg-indigo-700 disabled:bg-slate-400 text-white font-bold rounded-2xl shadow-lg shadow-indigo-200 transition-all flex items-center justify-center gap-2"
        >
          {isLoading ? (
            <i className="fas fa-circle-notch animate-spin"></i>
          ) : (
            <i className="fas fa-search"></i>
          )}
          최저가 분석 시작
        </button>
      </form>
      <div className="mt-4 flex flex-wrap gap-2 text-sm text-slate-500">
        <span className="font-semibold">인기 검색어:</span>
        <button onClick={() => setProductName('플레이스테이션 5 Pro')} className="hover:text-indigo-600 underline decoration-slate-300">PS5 Pro</button>
        <button onClick={() => setProductName('아이폰 16')} className="hover:text-indigo-600 underline decoration-slate-300">아이폰 16</button>
        <button onClick={() => setProductName('M3 맥북 에어')} className="hover:text-indigo-600 underline decoration-slate-300">M3 맥북</button>
      </div>
    </div>
  );
};

export default SearchSection;
