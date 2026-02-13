
import React, { useState } from 'react';
import { fetchProductAnalysis } from './services/geminiService';
import { AnalysisResult } from './types';
import SearchSection from './components/SearchSection';
import PriceTable from './components/PriceTable';
import DiscountSection from './components/DiscountSection';
import AlternativesSection from './components/AlternativesSection';
import PredictionSection from './components/PredictionSection';
import RefurbishedSection from './components/RefurbishedSection';
import AlertSetupSection from './components/AlertSetupSection';
import OfflineStoresSection from './components/OfflineStoresSection';

const App: React.FC = () => {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const getUserLocation = (): Promise<{ latitude: number; longitude: number } | undefined> => {
    return new Promise((resolve) => {
      if (!navigator.geolocation) {
        resolve(undefined);
        return;
      }
      navigator.geolocation.getCurrentPosition(
        (position) => {
          resolve({
            latitude: position.coords.latitude,
            longitude: position.coords.longitude,
          });
        },
        () => resolve(undefined),
        { timeout: 10000 }
      );
    });
  };

  const handleSearch = async (productName: string, targetPrice: string) => {
    setLoading(true);
    setError(null);
    try {
      const location = await getUserLocation();
      const data = await fetchProductAnalysis(productName, targetPrice, location);
      setResult(data);
    } catch (err: any) {
      setError(err.message || "제품 분석에 실패했습니다. 다시 시도해 주세요.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen pb-20">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center text-white">
              <i className="fas fa-search-dollar text-xl"></i>
            </div>
            <h1 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-violet-600">
              SmartPrice Expert
            </h1>
          </div>
          {/* 네비게이션 링크 삭제됨 */}
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 mt-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-extrabold text-slate-900 mb-4">
            더 이상 비싸게 사지 마세요. <span className="text-indigo-600">진짜 최저가</span>를 찾아드립니다.
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            AI 엔진이 온라인 최저가는 물론, 근처 오프라인 매장의 재고와 위치까지 한 번에 분석합니다.
          </p>
        </div>

        <SearchSection onSearch={handleSearch} isLoading={loading} />

        {error && (
          <div className="mt-8 p-4 bg-red-50 border border-red-200 rounded-xl text-red-700 flex items-center gap-3">
            <i className="fas fa-exclamation-circle"></i>
            {error}
          </div>
        )}

        {loading && (
          <div className="mt-12 flex flex-col items-center gap-4">
            <div className="w-16 h-16 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin"></div>
            <p className="text-indigo-600 font-medium animate-pulse">AI가 최저가와 주변 매장 정보를 찾는 중입니다...</p>
          </div>
        )}

        {result && !loading && (
          <div className="mt-12 space-y-12 animate-in fade-in slide-in-from-bottom-4 duration-700">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2">
                <PriceTable prices={result.prices} productName={result.productName} />
              </div>
              <div>
                <PredictionSection prediction={result.prediction} />
              </div>
            </div>

            <OfflineStoresSection stores={result.offlineStores} />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <DiscountSection discounts={result.discounts} />
              <AlertSetupSection steps={result.trackerSteps} />
            </div>

            <RefurbishedSection items={result.refurbished} />
            
            <AlternativesSection alternatives={result.alternatives} />

            {result.groundingSources.length > 0 && (
              <div className="bg-slate-100 p-6 rounded-2xl">
                <h3 className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-4">정보 검증 및 지도 소스</h3>
                <div className="flex flex-wrap gap-3">
                  {result.groundingSources.map((source, i) => (
                    <a 
                      key={i} 
                      href={source.uri} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="bg-white px-3 py-1.5 rounded-lg border border-slate-200 text-xs text-slate-600 hover:border-indigo-400 hover:text-indigo-600 transition"
                    >
                      {source.title} <i className="fas fa-external-link-alt ml-1 opacity-50"></i>
                    </a>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </main>

      <footer className="mt-20 py-10 border-t border-slate-200 text-center text-slate-500 text-sm">
        <p>© 2026 nekim. 모든 권리 보유. AI 기반 쇼핑 인텔리전스 서비스.</p>
      </footer>
    </div>
  );
};

export default App;
