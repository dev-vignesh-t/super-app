import { useEffect, useState } from "react";
import { fetchTopHeadlines } from "../services/newsApi";

const NewsWidget = () => {
  const [articles, setArticles] = useState([]);
  const [index, setIndex] = useState(0);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchTopHeadlines()
      .then((data) => setArticles(data))
      .catch(() => setError("Couldn't load news right now."))
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    if (articles.length === 0) return;
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % articles.length);
    }, 2000);
    return () => clearInterval(interval); // avoid memory leaks
  }, [articles]);

  const current = articles[index];

  return (
    <div className="overflow-hidden rounded-xl bg-slate-900 text-white">
      {loading && <p className="p-4 text-sm text-slate-400">Loading news…</p>}
      {!loading && error && <p className="p-4 text-sm text-red-400">{error}</p>}
      {!loading && !error && articles.length === 0 && (
        <p className="p-4 text-sm text-slate-400">No news articles available right now.</p>
      )}
      {current && (
        <>
          {current.urlToImage && (
            <img src={current.urlToImage} alt={current.title} className="h-32 w-full object-cover" />
          )}
          <div className="p-4">
            <p className="font-semibold">{current.title}</p>
            <p className="text-xs text-slate-400">{new Date(current.publishedAt).toLocaleString()}</p>
            <p className="mt-2 line-clamp-3 text-sm text-slate-300">{current.description}</p>
          </div>
        </>
      )}
    </div>
  );
};

export default NewsWidget;