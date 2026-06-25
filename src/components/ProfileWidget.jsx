import Avatar from "./Avatar";

const ProfileWidget = ({ user, categories }) => {
  if (!user) return null;
  return (
    <div className="rounded-xl bg-indigo-600 p-5 text-white">
      <div className="mb-3 flex items-center gap-3">
        <Avatar name={user.name} />
        <div>
          <p className="text-lg font-bold leading-tight">{user.name}</p>
          <p className="text-sm text-indigo-200">{user.email}</p>
          <p className="text-xl font-bold leading-tight">{user.username}</p>
        </div>
      </div>
      <div className="grid grid-cols-2 gap-2">
        {categories.map((c) => (
          <span key={c} className="rounded-full bg-indigo-500/60 px-3 py-1 text-center text-sm">
            {c}
          </span>
        ))}
      </div>
    </div>
  );
};

export default ProfileWidget;
