import { useDrop } from "react-dnd";
import TaskCard from "./TaskCard";

export default function KanbanColumn({ title, status, tasks, onDropTask, onOpenTask }) {
  const [{ isOver }, dropRef] = useDrop(() => ({
    accept: "TASK",
    drop: (item) => onDropTask(item.id, status),
    collect: (monitor) => ({
      isOver: monitor.isOver(),
    }),
  }));

  return (
    <div
      ref={dropRef}
      className={`w-1/4 p-4 rounded-lg border bg-gray-100
      ${isOver ? "bg-blue-100 border-blue-400" : "border-gray-300"}`}
    >
      <h2 className="font-semibold text-lg mb-4">{title}</h2>

      <div className="flex flex-col gap-3">
        {tasks?.map((task) => (
          <TaskCard
            key={task._id}
            task={task}
            onClick={() => onOpenTask(task)}
          />
        ))}
      </div>
    </div>
  );
}
