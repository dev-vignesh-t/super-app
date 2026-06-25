import { useEffect, useState } from "react";
import { fetchMovieDetails } from "../services/movieApi";

const MovieModal = ({ imdbID, onClose }) => {
  const [details, setDetails] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!imdbID) return;
    setDetails(null);
    setError(null);
    fetchMovieDetails(imdbID)
      .then(setDetails)
      .catch(() => setError("Couldn't load movie details right now."));
  }, [imdbID]);

  if (!imdbID) return null;

  return (
    <div
      onClick={onClose} // close on backdrop click
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="max-h-[85vh] w-full max-w-2xl overflow-y-auto rounded-xl bg-slate-900 text-white"
      >
        {error && <p className="p-6 text-red-400">{error}</p>}
        {!error && !details && <p className="p-6 text-slate-400">Loading…</p>}
        {details && (
          <div className="flex flex-col gap-4 p-6 sm:flex-row">
            <img
              src={details.Poster !== "N/A" ? details.Poster : "https://placehold.co/220x320?text=No+Image"}
              alt={details.Title}
              className="h-72 w-48 shrink-0 rounded-lg object-cover"
            />
            <div>
              <h2 className="text-2xl font-bold">{details.Title}</h2>
              <p className="mt-1 text-sm text-slate-400">
                {details.Genre} • {details.Runtime} • ⭐ {details.imdbRating}
              </p>
              <p className="mt-3 text-sm text-slate-300">{details.Plot}</p>
              <p className="mt-3 text-sm">
                <span className="text-slate-400">Cast: </span>
                {details.Actors}
              </p>
            </div>
          </div>
        )}
        <button
          onClick={onClose}
          className="m-4 rounded-full bg-rose-400 px-4 py-2 text-sm font-semibold text-black hover:bg-rose-300"
        >
          Close
        </button>
      </div>
    </div>
  );
};

export default MovieModal;
