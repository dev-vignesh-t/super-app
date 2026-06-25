import { Link } from "react-router-dom";
import { useStore } from "../store/useStore";
import ProfileWidget from "../components/ProfileWidget";
import WeatherWidget from "../components/WeatherWidget";
import NewsWidget from "../components/NewsWidget";
import TimerWidget from "../components/TimerWidget";
import NotesWidget from "../components/NotesWidget";

const Dashboard = () => {
  const user = useStore((state) => state.user);
  const categories = useStore((state) => state.categories);

  return (
    <div className="min-h-screen bg-slate-950 p-6 text-white">
      <div className="mb-6 flex items-center justify-between">
        <h1 className="logo-font text-3xl text-green-400">Super app</h1>
        <Link
          to="/movies"
          className="rounded-full bg-green-500 px-5 py-2 text-sm font-semibold text-black hover:bg-green-400"
        >
          Browse
        </Link>
      </div>

      {/* 3-column grid: col1 = Profile/Weather stacked, col2 = Notes/Timer stacked, col3 = News (spans both rows) — matches the mockup's arrangement */}
      <div className="grid gap-4 md:grid-cols-3 md:grid-rows-2">
        <div className="md:row-span-1">
          <ProfileWidget user={user} categories={categories} />
        </div>
        <div className="md:row-span-1">
          <NotesWidget />
        </div>
        <div className="md:col-start-3 md:row-span-2">
          <NewsWidget />
        </div>

        <div className="md:row-span-1">
          <WeatherWidget />
        </div>
        <div className="md:row-span-1">
          <TimerWidget />
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
