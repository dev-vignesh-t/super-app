import { useEffect, useState } from "react";
import { useStore } from "../store/useStore";
import { searchMoviesByGenre } from "../services/movieApi";
import MovieCard from "../components/MovieCard";
import MovieModal from "../components/MovieModal";
import Avatar from "../components/Avatar";

const Movies = () => {
  const categories = useStore((state) => state.categories);
  const user = useStore((state) => state.user);
  const [moviesByCategory, setMoviesByCategory] = useState({});
  const [error, setError] = useState(null);
  const [activeMovieId, setActiveMovieId] = useState(null);

  useEffect(() => {
    let cancelled = false;

    Promise.all(
      categories.map(async (category) => {
        try {
          const results = await searchMoviesByGenre(category);
          return [category, results];
        } catch {
          return [category, []];
        }
      })
    )
      .then((entries) => {
        if (cancelled) return;
        const next = Object.fromEntries(entries);
        setMoviesByCategory(next);
        if (entries.every(([, results]) => results.length === 0)) {
          setError("Couldn't load movies right now. Check your OMDB API key.");
        }
      })
      .catch(() => !cancelled && setError("Couldn't load movies right now."));

    return () => {
      cancelled = true;
    };
  }, [categories]);

  return (
    <div className="min-h-screen bg-black p-6 text-white">
      <div className="mb-6 flex items-center justify-between">
        <h1 className="logo-font text-2xl text-green-400">Super app</h1>
        <Avatar name={user?.name} size="h-10 w-10" />
      </div>
      <h2 className="mb-6 text-lg text-slate-300">Entertainment according to your choice</h2>

      {error && <p className="text-sm text-red-400">{error}</p>}

      <div className="space-y-8">
        {categories.map((category) => (
          <div key={category}>
            <h3 className="mb-3 text-sm font-semibold text-slate-400">{category}</h3>
            <div className="flex gap-4 overflow-x-auto pb-2">
              {(moviesByCategory[category] || []).length === 0 && (
                <p className="text-sm text-slate-500">No results for this category yet.</p>
              )}
              {(moviesByCategory[category] || []).map((movie) => (
                <MovieCard
                  key={movie.imdbID}
                  movie={movie}
                  onClick={() => setActiveMovieId(movie.imdbID)}
                />
              ))}
            </div>
          </div>
        ))}
      </div>

      <MovieModal imdbID={activeMovieId} onClose={() => setActiveMovieId(null)} />
    </div>
  );
};

export default Movies;
