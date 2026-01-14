import { Link } from "react-router-dom";

export default function ProjectCard({ project }) {
  return (
    <Link
      to={`/project/${project._id}`}
      className="block bg-white shadow-md rounded-lg p-5 border hover:shadow-lg transition cursor-pointer"
    >
      <h2 className="text-xl font-semibold">{project.name}</h2>

      {project.description && (
        <p className="text-gray-600 text-sm mt-2 line-clamp-2">
          {project.description}
        </p>
      )}

      <div className="flex justify-between items-center mt-4 text-sm">
        <span
          className={`px-3 py-1 rounded-full text-white text-xs ${
            project.status === "active"
              ? "bg-blue-600"
              : project.status === "completed"
              ? "bg-green-600"
              : "bg-gray-500"
          }`}
        >
          {project.status.toUpperCase()}
        </span>

        <span className="text-gray-500 text-xs">
          {new Date(project.createdAt).toLocaleDateString()}
        </span>
      </div>
    </Link>
  );
}
