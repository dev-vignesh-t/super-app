import axios from "axios";

// In dev, hits the Vercel serverless function directly via `vercel dev`,
// or falls back to calling NewsAPI directly from the browser (works fine on
// localhost — the CORS/production block only applies to deployed domains).
const useDirectCall = import.meta.env.DEV && !import.meta.env.VITE_USE_PROXY;

export const fetchTopHeadlines = async (category = "general") => {
  if (useDirectCall) {
    const apiKey = import.meta.env.VITE_NEWS_API_KEY;
    const response = await axios.get("https://newsapi.org/v2/top-headlines", {
      params: { category, language: "en", apiKey },
    });
    return response.data.articles || [];
  }

  // Production: go through our own /api/news serverless function
  const response = await axios.get("/api/news", { params: { category } });
  return response.data.articles || [];
};