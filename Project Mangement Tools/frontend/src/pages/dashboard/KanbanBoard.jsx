import { useParams } from "react-router-dom";
import DashboardLayout from "../../components/layout/DashboardLayout";
import { DndProvider } from "react-dnd";
import { HTML5Backend } from "react-dnd-html5-backend";
import KanbanColumn from "../../components/tasks/KanbanColumn";
import { useTasks } from "../../hooks/useTasks";
import TaskModal from "../../components/tasks/TaskModal";
import { useState } from "react";

export default function KanbanBoard() {
  const { id } = useParams();
  const { tasksQuery, updateStatus, createTask } = useTasks(id);

  const tasks = tasksQuery.data?.data || [];

  const [openModal, setOpenModal] = useState(false);

  const handleDropTask = async (taskId, newStatus) => {
    await updateStatus({ id: taskId, status: newStatus });
  };

  const handleCreateTask = async (form) => {
    await createTask({ ...form, projectId: id });
  };

  return (
    <DashboardLayout>
      <div className="flex justify-between mb-6">
        <h1 className="text-2xl font-bold">Kanban Board</h1>

        <button
          onClick={() => setOpenModal(true)}
          className="px-4 py-2 bg-blue-600 text-white rounded"
        >
          + New Task
        </button>
      </div>

      <DndProvider backend={HTML5Backend}>
        <div className="flex gap-5">
          <KanbanColumn
            title="Todo"
            status="todo"
            tasks={tasks.filter((t) => t.status === "todo")}
            onDropTask={handleDropTask}
          />

          <KanbanColumn
            title="In Progress"
            status="in-progress"
            tasks={tasks.filter((t) => t.status === "in-progress")}
            onDropTask={handleDropTask}
          />

          <KanbanColumn
            title="Review"
            status="review"
            tasks={tasks.filter((t) => t.status === "review")}
            onDropTask={handleDropTask}
          />

          <KanbanColumn
            title="Completed"
            status="completed"
            tasks={tasks.filter((t) => t.status === "completed")}
            onDropTask={handleDropTask}
          />
        </div>
      </DndProvider>

      <TaskModal
        open={openModal}
        onClose={() => setOpenModal(false)}
        onSubmit={handleCreateTask}
      />
    </DashboardLayout>
  );
}
