
import { GoogleGenAI, Type } from "@google/genai";
import { NewsResponse } from "../types";

export const fetchLatestTechNews = async (): Promise<NewsResponse> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
  
  const prompt = `
    今日の最新テックニュースを5つ教えてください。
    条件：
    1. 非常にシンプルで、子供でもわかるような優しい言葉で要約してください。
    2. 各ニュースにタイトル、要約、参照元のURLを含めてください。
    3. 結果は必ず指定されたJSON形式で返してください。
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        tools: [{ googleSearch: {} }],
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            news: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  title: { type: Type.STRING, description: "ニュースのタイトル" },
                  summary: { type: Type.STRING, description: "子供でもわかる簡単な要約" },
                  url: { type: Type.STRING, description: "ニュース記事のURL" }
                },
                required: ["title", "summary", "url"]
              }
            }
          },
          required: ["news"]
        }
      }
    });

    const jsonText = response.text.trim();
    return JSON.parse(jsonText) as NewsResponse;
  } catch (error) {
    console.error("News fetch error:", error);
    throw new Error("ニュースの取得に失敗しました。時間をおいてから再度お試しください。");
  }
};
