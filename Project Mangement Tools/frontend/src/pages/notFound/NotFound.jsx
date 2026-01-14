import { Link } from "react-router-dom";

// NotFound component for handling 404 errors
export default function NotFound() {
  return (
    <div className="h-screen flex items-center justify-center flex-col bg-gray-100">
      <h1 className="text-6xl font-bold text-gray-700 mb-4">404</h1>
      <p className="text-gray-600 mb-6 text-lg">Page Not Found</p>
      <Link
        to="/dashboard"
        className="px-6 py-2 bg-blue-600 text-white rounded"
      >
        Go to Dashboard
      </Link>
    </div>
  );
}
