
export interface NewsItem {
  title: string;
  summary: string;
  url: string;
}

export interface NewsResponse {
  news: NewsItem[];
}
