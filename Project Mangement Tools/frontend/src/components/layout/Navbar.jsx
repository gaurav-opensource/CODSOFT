import { useContext } from "react";
import { AuthContext } from "../../context/AuthContext";

export default function Navbar() {
  const { user } = useContext(AuthContext);

  return (
    <nav className="w-full bg-white shadow-sm border-b h-16 flex items-center justify-end px-6">
      <div className="flex items-center gap-3">
        <span className="font-medium text-gray-700">{user?.name}</span>

        <div className="w-10 h-10 bg-blue-600 text-white rounded-full flex items-center justify-center font-semibold">
          {user?.name ? user.name[0].toUpperCase() : "U"}
        </div>
      </div>
    </nav>
  );
}
