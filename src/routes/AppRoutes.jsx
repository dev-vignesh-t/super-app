import { Routes, Route, Navigate } from "react-router-dom";
import { useStore } from "../store/useStore";

import Register from "../pages/Register";
import Categories from "../pages/Categories";
import Dashboard from "../pages/Dashboard";
import Movies from "../pages/Movies";

// Blocks access until the previous step in the flow is complete
const RequireUser = ({ children }) => {
  const user = useStore((state) => state.user);
  return user ? children : <Navigate to="/" replace />;
};

const RequireCategories = ({ children }) => {
  const user = useStore((state) => state.user);
  const categories = useStore((state) => state.categories);
  if (!user) return <Navigate to="/" replace />;
  if (categories.length < 3) return <Navigate to="/categories" replace />;
  return children;
};

const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<Register />} />
      <Route
        path="/categories"
        element={
          <RequireUser>
            <Categories />
          </RequireUser>
        }
      />
      <Route
        path="/dashboard"
        element={
          <RequireCategories>
            <Dashboard />
          </RequireCategories>
        }
      />
      <Route
        path="/movies"
        element={
          <RequireCategories>
            <Movies />
          </RequireCategories>
        }
      />
    </Routes>
  );
};

export default AppRoutes;
