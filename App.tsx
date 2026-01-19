
import React, { useState, useEffect } from 'react';
import { fetchLatestTechNews } from './services/geminiService';
import { NewsItem } from './types';

const App: React.FC = () => {
  const [news, setNews] = useState<NewsItem[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const getNews = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await fetchLatestTechNews();
      setNews(data.news);
    } catch (err) {
      setError(err instanceof Error ? err.message : '予期せぬエラーが発生しました');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getNews();
  }, []);

  return (
    <div className="max-w-2xl mx-auto px-4 py-8 md:py-12">
      {/* Header */}
      <header className="mb-10 text-center">
        <h1 className="text-3xl font-bold text-blue-600 mb-2">
          やさしいテックニュース 🚀
        </h1>
        <p className="text-gray-600">
          今日のテクノロジーの話題を、世界一わかりやすくお届けします。
        </p>
      </header>

      {/* Main Content */}
      <main className="space-y-6">
        {loading ? (
          <div className="flex flex-col items-center justify-center py-20 space-y-4">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
            <p className="text-gray-500">最新ニュースを探しています...</p>
          </div>
        ) : error ? (
          <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-center">
            <p>{error}</p>
            <button 
              onClick={getNews}
              className="mt-4 bg-red-600 text-white px-6 py-2 rounded-full hover:bg-red-700 transition"
            >
              もう一度試す
            </button>
          </div>
        ) : (
          <>
            <div className="flex justify-end mb-4">
              <button 
                onClick={getNews}
                className="text-sm text-blue-600 hover:text-blue-800 flex items-center gap-1"
              >
                <span>🔄</span> 情報を更新する
              </button>
            </div>
            
            <div className="grid gap-6">
              {news.map((item, index) => (
                <div 
                  key={index} 
                  className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow"
                >
                  <h2 className="text-xl font-bold text-gray-800 mb-3">
                    {item.title}
                  </h2>
                  <p className="text-gray-600 leading-relaxed mb-4">
                    {item.summary}
                  </p>
                  <a 
                    href={item.url} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="inline-block text-sm font-semibold text-blue-500 hover:underline"
                  >
                    もっと詳しく読む →
                  </a>
                </div>
              ))}
            </div>
          </>
        )}
      </main>

      {/* Footer */}
      <footer className="mt-16 pt-8 border-t border-gray-200 text-center text-gray-400 text-xs">
        <p>© 2024 やさしいテックニュース | Powered by Gemini AI</p>
        <div className="mt-4 text-gray-300">
          <p>※初心者向け学習用デモアプリです</p>
        </div>
      </footer>
    </div>
  );
};

export default App;
