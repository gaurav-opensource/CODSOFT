import { useDrag } from "react-dnd";

export default function TaskCard({ task, onClick }) {
  const [{ isDragging }, dragRef] = useDrag(() => ({
    type: "TASK",
    item: { id: task._id, status: task.status },
    collect: (monitor) => ({
      isDragging: monitor.isDragging(),
    }),
  }));

  return (
    <div
      ref={dragRef}
      onClick={onClick}
      className={`bg-white p-4 rounded shadow cursor-pointer border 
      hover:shadow-md transition ${isDragging ? "opacity-50" : ""}`}
    >
      <h3 className="font-semibold text-gray-800">{task.title}</h3>

      {task.description && (
        <p className="text-gray-600 text-sm mt-1 line-clamp-2">
          {task.description}
        </p>
      )}

      <div className="flex justify-between items-center mt-3 text-xs text-gray-500">
        <span>
          {task.deadline ? new Date(task.deadline).toLocaleDateString() : ""}
        </span>

        {task.priority && (
          <span
            className={`px-2 py-1 rounded-full text-white ${
              task.priority === "high"
                ? "bg-red-500"
                : task.priority === "medium"
                ? "bg-yellow-500"
                : "bg-green-500"
            }`}
          >
            {task.priority}
          </span>
        )}
      </div>
    </div>
  );
}
