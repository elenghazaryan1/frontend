import { NavLink } from "react-router-dom";

export const Navbar = () => {
  return (
    <nav className="bg-pink-500 text-white px-6 py-4">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <NavLink to="/" end className="text-xl font-bold tracking-tight">
          My Blog
        </NavLink>

        <div className="flex items-center gap-2" aria-label="Main navigation">
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              `rounded-md px-3 py-2 text-sm font-medium transition-colors ${
                isActive ? "bg-white/20" : "hover:bg-white/10"
              }`
            }
          >
            Home
          </NavLink>
          <NavLink
            to="/add-post"
            className={({ isActive }) =>
              `rounded-md px-3 py-2 text-sm font-medium transition-colors ${
                isActive ? "bg-white/20" : "hover:bg-white/10"
              }`
            }
          >
            Add Post
          </NavLink>
        </div>
      </div>
    </nav>
  );
};
