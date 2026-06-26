// Vercel serverless function: GET /api/news?category=general
// NewsAPI's free "Developer" plan blocks requests made directly from a browser
// on any domain other than localhost. Calling it here, server-side, avoids that
// restriction entirely — and keeps the API key out of the public client bundle.
export default async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store, max-age=0");
  const { category = "general" } = req.query;
  const apiKey = process.env.NEWS_API_KEY; // set this in Vercel (no VITE_ prefix needed here)

  if (!apiKey) {
    return res.status(500).json({ error: "NEWS_API_KEY is not configured on the server." });
  }

  try {
    const url = `https://newsapi.org/v2/top-headlines?category=${encodeURIComponent(
      category
    )}&language=en&apiKey=${apiKey}`;

    const response = await fetch(url);
    const data = await response.json();

    if (data.status !== "ok") {
      return res.status(response.status).json({ error: data.message || "News request failed." });
    }

    return res.status(200).json({ articles: data.articles || [] });
  } catch {
    return res.status(502).json({ error: "Couldn't reach the news provider." });
  }
}