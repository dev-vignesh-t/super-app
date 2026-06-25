import axios from "axios";

const newsClient = axios.create({
  baseURL: "https://newsapi.org/v2",
});

const NEWS_API_KEY = import.meta.env.VITE_NEWS_API_KEY;

export const fetchTopHeadlines = async (category = "general") => {
  const response = await newsClient.get("/top-headlines", {
    params: { category, language: "en", apiKey: NEWS_API_KEY },
  });
  return response.data.articles || [];
};
