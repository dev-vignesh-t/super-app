const Avatar = ({ name = "?", size = "h-16 w-16", className = "" }) => {
  const initial = name.trim().charAt(0).toUpperCase() || "?";

  return (
    <div
      className={`flex ${size} items-center justify-center rounded-full bg-gradient-to-br from-fuchsia-500 to-indigo-600 text-xl font-bold text-white ring-2 ring-white/30 ${className}`}
    >
      {initial}
    </div>
  );
};

export default Avatar;
