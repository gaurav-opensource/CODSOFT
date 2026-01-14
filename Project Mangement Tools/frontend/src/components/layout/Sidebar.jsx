import { NavLink, useNavigate } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../../context/AuthContext";

export default function Sidebar() {
  const navigate = useNavigate();
  const { logout } = useContext(AuthContext);

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const navClasses =
    "px-4 py-2 rounded-md text-sm font-medium flex items-center gap-2";

  return (
    <aside className="w-64 bg-white border-r shadow-sm h-screen fixed left-0 top-0 p-5 flex flex-col justify-between">
      {/* Top Section */}
      <div>
        <h1 className="text-2xl font-bold mb-8 text-blue-600">PM Tool</h1>

        <nav className="flex flex-col gap-3">
          <NavLink
            to="/dashboard"
            className={({ isActive }) =>
              `${navClasses} ${
                isActive ? "bg-blue-600 text-white" : "text-gray-700 hover:bg-gray-100"
              }`
            }
          >
            📊 Dashboard
          </NavLink>

          <NavLink
            to="/projects"
            className={({ isActive }) =>
              `${navClasses} ${
                isActive ? "bg-blue-600 text-white" : "text-gray-700 hover:bg-gray-100"
              }`
            }
          >
            🗂 Projects
          </NavLink>
        </nav>
      </div>

      {/* Logout */}
      <button
        onClick={handleLogout}
        className="px-4 py-2 bg-red-500 text-white rounded-md hover:bg-red-600"
      >
        Logout
      </button>
    </aside>
  );
}
