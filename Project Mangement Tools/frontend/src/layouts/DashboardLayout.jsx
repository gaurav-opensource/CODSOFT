import { Link } from "react-router-dom";

// DashboardLayout component with left sidebar and right panel
export default function DashboardLayout({ children }) {
  return (
    <div className="flex min-h-screen bg-gray-100">

      {/* LEFT SIDEBAR */}
      <aside className="w-64 bg-white shadow-md border-r p-6 fixed h-full">
        <h1 className="text-2xl font-bold mb-10 text-blue-600">PM Tool</h1>

        <nav className="space-y-3">
          <Link
            to="/dashboard"
            className="block px-4 py-2 rounded hover:bg-blue-100 font-medium"
          >
            📁 Projects
          </Link>

          <Link
            to="/tasks"
            className="block px-4 py-2 rounded hover:bg-blue-100 font-medium"
          >
            📝 Tasks
          </Link>

          <Link
            to="/profile"
            className="block px-4 py-2 rounded hover:bg-blue-100 font-medium"
          >
            👤 Profile
          </Link>
        </nav>
      </aside>

      {/* RIGHT PANEL */}
      <main className="ml-64 w-full p-8">{children}</main>
    </div>
  );
}
