import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useStore } from "../store/useStore";

// Matches the mockup's 9 categories (see requirement doc Conflict #2)
const CATEGORIES = [
  { name: "Action", color: "bg-orange-600", emoji: "🔥" },
  { name: "Drama", color: "bg-purple-400", emoji: "🎭" },
  { name: "Romance", color: "bg-green-600", emoji: "💞" },
  { name: "Thriller", color: "bg-blue-400", emoji: "🕵️" },
  { name: "Western", color: "bg-amber-800", emoji: "🤠" },
  { name: "Horror", color: "bg-violet-700", emoji: "👻" },
  { name: "Fantasy", color: "bg-pink-500", emoji: "🐉" },
  { name: "Music", color: "bg-red-600", emoji: "🎵" },
  { name: "Fiction", color: "bg-emerald-300", emoji: "🚀" },
];

const MIN_CATEGORIES = 3;

const Categories = () => {
  const setCategories = useStore((state) => state.setCategories);
  const navigate = useNavigate();
  const [selected, setSelected] = useState([]);

  const toggle = (name) => {
    setSelected((prev) =>
      prev.includes(name) ? prev.filter((c) => c !== name) : [...prev, name]
    );
  };

  const canContinue = selected.length >= MIN_CATEGORIES;

  const handleContinue = () => {
    if (!canContinue) return;
    setCategories(selected);
    navigate("/dashboard");
  };

  return (
    <div className="min-h-screen bg-black px-8 py-10 text-white md:flex md:gap-12">
      <div className="mb-8 md:mb-0 md:w-1/3">
        <h1 className="logo-font mb-4 text-3xl text-green-400">Super app</h1>
        <h2 className="mb-6 text-4xl font-bold">Choose your entertainment category</h2>

        <div className="mb-4 flex flex-wrap gap-2">
          {selected.map((name) => (
            <span
              key={name}
              onClick={() => toggle(name)}
              className="flex cursor-pointer items-center gap-2 rounded-full border border-green-500 px-4 py-1 text-sm"
            >
              {name} <span className="text-green-400">X</span>
            </span>
          ))}
        </div>

        {!canContinue && (
          <p className="text-sm text-red-500">⚠ Minimum 3 category required</p>
        )}
      </div>

      <div className="grid flex-1 grid-cols-2 gap-4 md:grid-cols-3">
        {CATEGORIES.map(({ name, color, emoji }) => {
          const isSelected = selected.includes(name);
          return (
            <button
              key={name}
              onClick={() => toggle(name)}
              className={`rounded-lg p-4 text-left transition hover:scale-105 ${color} ${
                isSelected ? "ring-2 ring-green-400" : ""
              }`}
            >
              <span className="font-semibold">{name}</span>
              <div className="mt-3 flex h-20 w-full items-center justify-center rounded bg-black/20 text-4xl">
                {emoji}
              </div>
            </button>
          );
        })}
      </div>

      <div className="mt-8 flex justify-end md:mt-0 md:items-end">
        <button
          onClick={handleContinue}
          disabled={!canContinue}
          className={`rounded-full px-6 py-2 font-semibold ${
            canContinue
              ? "bg-green-500 text-black hover:bg-green-400"
              : "cursor-not-allowed bg-neutral-700 text-neutral-400"
          }`}
        >
          Next Page
        </button>
      </div>
    </div>
  );
};

export default Categories;
