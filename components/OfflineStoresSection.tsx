
import React from 'react';
import { OfflineStore } from '../types';

interface OfflineStoresSectionProps {
  stores: OfflineStore[];
}

const OfflineStoresSection: React.FC<OfflineStoresSectionProps> = ({ stores }) => {
  return (
    <div className="mt-12">
      <h3 className="text-2xl font-bold text-slate-800 mb-6 flex items-center gap-3">
        <i className="fas fa-map-marker-alt text-rose-500"></i>
        내 주변 오프라인 매장 찾기
      </h3>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {stores && stores.length > 0 ? (
          stores.map((store, idx) => (
            <div key={idx} className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm hover:shadow-md transition-all flex flex-col group">
              <div className="flex justify-between items-start mb-3">
                <h4 className="font-bold text-slate-900 text-lg group-hover:text-indigo-600 transition">{store.name}</h4>
                <span className="bg-indigo-50 text-indigo-600 text-[10px] font-extrabold px-2 py-1 rounded uppercase tracking-wider">
                  {store.distance}
                </span>
              </div>
              
              <div className="space-y-2 mb-6">
                <div className="flex items-start gap-2 text-sm text-slate-600">
                  <i className="fas fa-map-pin text-slate-400 mt-1"></i>
                  <span>{store.address}</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <span className={`w-2 h-2 rounded-full ${store.status.includes('영업 중') ? 'bg-emerald-500' : 'bg-slate-300'}`}></span>
                  <span className="text-slate-500">{store.status}</span>
                </div>
              </div>

              <div className="mt-auto flex gap-2">
                <a
                  href={store.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 py-3 bg-emerald-500 hover:bg-emerald-600 text-white text-center font-bold rounded-xl transition flex items-center justify-center gap-2"
                >
                  <i className="fas fa-map"></i> 네이버 지도로 보기
                </a>
              </div>
            </div>
          ))
        ) : (
          <div className="col-span-full py-12 text-center bg-slate-50 border-2 border-dashed border-slate-200 rounded-3xl text-slate-400">
            <i className="fas fa-store-slash text-3xl mb-3"></i>
            <p>주변에 해당 제품을 취급하는 매장을 찾지 못했습니다.</p>
          </div>
        )}
      </div>
      <p className="mt-4 text-xs text-slate-400 text-center">
        * 실제 재고 상황은 매장 방문 전 전화로 확인하는 것을 권장합니다.
      </p>
    </div>
  );
};

export default OfflineStoresSection;
