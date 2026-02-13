
import { GoogleGenAI } from "@google/genai";
import { AnalysisResult } from "../types";

const API_KEY = process.env.API_KEY || "";

/**
 * AI 응답 텍스트에서 JSON 부분만 추출하는 함수
 */
const extractJson = (text: string) => {
  try {
    // 마크다운 코드 블록 제거 시도
    const jsonMatch = text.match(/```(?:json)?\s*([\s\S]*?)\s*```/);
    const cleanText = jsonMatch ? jsonMatch[1] : text;
    return JSON.parse(cleanText.trim());
  } catch (e) {
    console.error("JSON 파싱 실패:", e, text);
    throw new Error("AI 응답을 데이터로 변환하는 데 실패했습니다.");
  }
};

export const fetchProductAnalysis = async (
  productName: string, 
  targetPrice?: string,
  location?: { latitude: number; longitude: number }
): Promise<AnalysisResult> => {
  const ai = new GoogleGenAI({ apiKey: API_KEY });
  
  // 프롬프트에 JSON 형식 엄격 준수 강조
  const prompt = `
    제품 "${productName}"${targetPrice ? ` (목표가: ${targetPrice})` : ''}에 대해 분석해줘.
    너는 20년 경력의 쇼핑 인텔리전스 전문가야. 
    반드시 한국어로 모든 내용을 작성해야 하며, 한국 쇼핑몰(쿠팡, 네이버 쇼핑, 다나와 등)과 오프라인 매장을 모두 고려해줘.

    사용자의 현재 위치(${location ? `${location.latitude}, ${location.longitude}` : '알 수 없음'})를 기반으로 근처에서 이 제품을 실제로 보고 구매할 수 있는 오프라인 매장(하이마트, 일렉트로마트, 백화점 등)을 찾아줘.

    다음 구조의 유효한 JSON 객체 하나만 출력해. 다른 설명은 하지 마:
    {
      "productName": "제품명",
      "prices": [{"store": "상점명", "finalPrice": "가격", "shippingFee": "배송비", "inStock": true, "reliability": "신뢰도", "link": "url"}],
      "discounts": [{"benefit": "혜택", "howToApply": "방법", "discountAmount": "할인액", "expiry": "만료일", "finalEffectivePrice": "체감가"}],
      "alternatives": [{"name": "제품명", "averagePrice": "가격", "pros": ["장점"], "cons": ["단점"], "recommendedFor": "대상", "vsOriginal": "비교"}],
      "prediction": {"recommendation": "BUY_NOW", "explanation": "이유", "expectedSaleTiming": "시기", "expectedDiscountRange": "범위"},
      "refurbished": [{"store": "판매처", "condition": "상태", "price": "가격", "savings": "절약", "warranty": "보증", "details": "상세"}],
      "offlineStores": [{"name": "매장명", "address": "주소", "distance": "거리", "status": "영업상태", "mapUrl": "지도링크"}],
      "trackerSteps": [{"step": "단계", "description": "설명"}]
    }
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        // googleMaps나 googleSearch 도구 사용 시 responseMimeType 설정 불가
        tools: [{ googleSearch: {} }, { googleMaps: {} }],
        toolConfig: {
          retrievalConfig: {
            latLng: location ? {
              latitude: location.latitude,
              longitude: location.longitude
            } : undefined
          }
        }
      },
    });

    const text = response.text;
    if (!text) throw new Error("AI 응답이 비어 있습니다.");
    
    // 수동으로 JSON 추출 및 파싱
    let result = extractJson(text) as AnalysisResult;
    
    // Grounding 데이터 추출 (출처 및 지도 링크)
    const chunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks || [];
    const sources = chunks.map(chunk => {
      if (chunk.web) return { title: chunk.web.title || '출처', uri: chunk.web.uri || '#' };
      if (chunk.maps) return { title: chunk.maps.title || '지도 위치', uri: chunk.maps.uri || '#' };
      return null;
    }).filter(s => s !== null) as Array<{title: string, uri: string}>;

    // 지도 링크 보정 로직
    if (result.offlineStores && result.offlineStores.length > 0) {
      result.offlineStores = result.offlineStores.map((store) => {
        const mapChunk = chunks.find(c => c.maps && c.maps.title?.includes(store.name));
        return {
          ...store,
          mapUrl: mapChunk?.maps?.uri || store.mapUrl || `https://map.naver.com/v5/search/${encodeURIComponent(store.name + ' ' + store.address)}`
        };
      });
    }
    
    return { ...result, groundingSources: sources };
  } catch (error) {
    console.error("Gemini Analysis Error:", error);
    throw error;
  }
};
