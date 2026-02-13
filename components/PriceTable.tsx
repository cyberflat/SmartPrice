
import React from 'react';
import { PriceInfo } from '../types';

interface PriceTableProps {
  prices: PriceInfo[];
  productName: string;
}

const PriceTable: React.FC<PriceTableProps> = ({ prices, productName }) => {
  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
      <div className="p-6 border-b border-slate-100 flex items-center justify-between">
        <h3 className="text-xl font-bold text-slate-800">
          <i className="fas fa-list-ol text-indigo-500 mr-2"></i>
          실시간 최저가 목록
        </h3>
        <span className="text-sm text-slate-500">검증된 {prices.length}개의 결과 발견</span>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead className="bg-slate-50 text-slate-500 text-sm font-semibold">
            <tr>
              <th className="px-6 py-4">판매처</th>
              <th className="px-6 py-4 text-indigo-600">최종가 (배송비 포함)</th>
              <th className="px-6 py-4">상태</th>
              <th className="px-6 py-4">신뢰도</th>
              <th className="px-6 py-4">이동</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {prices.map((price, idx) => (
              <tr key={idx} className="hover:bg-slate-50 transition-colors">
                <td className="px-6 py-4 font-medium text-slate-900">{price.store}</td>
                <td className="px-6 py-4">
                  <div className="flex flex-col">
                    <span className="text-lg font-bold text-slate-900">{price.finalPrice}</span>
                    <span className="text-xs text-slate-400">배송비: {price.shippingFee}</span>
                  </div>
                </td>
                <td className="px-6 py-4">
                  {price.inStock ? (
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-emerald-100 text-emerald-800">
                      재고 있음
                    </span>
                  ) : (
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-800">
                      품절
                    </span>
                  )}
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-1.5">
                    <div className="flex text-amber-400 text-xs">
                      <i className="fas fa-star"></i>
                      <i className="fas fa-star"></i>
                      <i className="fas fa-star"></i>
                      <i className="fas fa-star"></i>
                      <i className="fas fa-star-half-alt"></i>
                    </div>
                    <span className="text-sm text-slate-600">{price.reliability}</span>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <a
                    href={price.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 px-4 py-2 bg-indigo-50 text-indigo-700 font-semibold rounded-lg hover:bg-indigo-100 transition"
                  >
                    상점 가기 <i className="fas fa-external-link-alt text-xs"></i>
                  </a>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default PriceTable;
