const MovieCard = ({ movie, onClick }) => {
  return (
    <button
      onClick={onClick}
      className="w-36 shrink-0 overflow-hidden rounded-lg text-left transition duration-200 hover:scale-105 hover:shadow-xl hover:shadow-black/50"
    >
      <img
        src={movie.Poster !== "N/A" ? movie.Poster : "https://placehold.co/200x300?text=No+Image"}
        alt={movie.Title}
        className="h-52 w-full object-cover"
      />
      <p className="mt-1 truncate text-sm font-medium text-white">{movie.Title}</p>
      <p className="text-xs text-slate-400">{movie.Year}</p>
    </button>
  );
};

export default MovieCard;
