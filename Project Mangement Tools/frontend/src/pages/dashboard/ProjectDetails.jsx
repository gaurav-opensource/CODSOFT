import React, { useEffect, useState } from "react";
import axios from "axios";
import { useParams, Link } from "react-router-dom";
import axiosClient from "../../api/axiosClient";

export default function ProjectDetails() {
  const { id } = useParams();

  const [project, setProject] = useState({});
  const [tasks, setTasks] = useState([]);

  const [title, setTitle] = useState("");
  const [deadline, setDeadline] = useState("");
  const [assignedTo, setAssignedTo] = useState("");   
  const [openModal, setOpenModal] = useState(false);

  useEffect(() => {
    loadProject();
    loadTasks();
  }, []);

  // Load Project Details
  const loadProject = async () => {
    const res = await axios.get(`${axiosClient.defaults.baseURL}/api/projects/${id}`);
    setProject(res.data);
  };

  // Load tasks for this project
  const loadTasks = async () => {
    const res = await axios.get(`${axiosClient.defaults.baseURL}/api/tasks/project/${id}`);
    setTasks(res.data);
  };

  // Create Task
  const createTask = async (e) => {
    e.preventDefault();

    await axios.post(`${axiosClient.defaults.baseURL}/api/tasks`, {
      projectId: id,
      title,
      deadline,
      assignedTo
    });

    setTitle("");
    setDeadline("");
    setAssignedTo("");
    setOpenModal(false);

    loadTasks();
  };

  // Progress Calculation
  const completed = tasks.filter((t) => t.status === "completed").length;
  const total = tasks.length;
  const progress = total > 0 ? Math.round((completed / total) * 100) : 0;

  return (
    <div className="p-8 bg-gray-100 min-h-screen">

      {/* HEADER */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-800 text-white p-8 rounded-xl shadow-lg mb-8">
        <h1 className="text-4xl font-bold mb-3">{project.name}</h1>
        <p className="opacity-90 text-lg">{project.description}</p>

        {/* Progress Bar */}
        <div className="mt-6">
          <p className="font-semibold mb-1">Project Progress: {progress}%</p>
          <div className="w-full h-4 bg-white/30 rounded-full overflow-hidden">
            <div
              className="h-4 bg-green-500 rounded-full transition-all"
              style={{ width: `${progress}%` }}
            ></div>
          </div>
        </div>
      </div>

      {/* HEADER OPTIONS */}
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-2xl font-bold">Tasks</h2>
        <button
          onClick={() => setOpenModal(true)}
          className="px-5 py-2 text-white bg-green-600 rounded-lg shadow hover:bg-green-700 transition"
        >
          + Add Task
        </button>
      </div>

      {/* TASKS GRID */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">

        {tasks.length === 0 && (
          <p className="text-gray-600 col-span-3 text-center text-lg mt-5">
            No tasks yet. Click “Add Task” to create your first one.
          </p>
        )}

        {tasks.map((task) => (
          <Link
            to={`/task/${task._id}`}
            key={task._id}
            className="bg-white p-5 rounded-lg shadow hover:shadow-xl transition border-l-4 border-blue-600"
          >
            <h3 className="text-xl font-semibold mb-2">{task.title}</h3>

            <p className="text-sm text-gray-600">
              Deadline: <span className="font-medium">{task.deadline?.slice(0, 10)}</span>
            </p>

            <p className="text-sm text-gray-600 mt-1">
              Assigned To: <span className="font-medium">{task.assignedTo}</span>
            </p>

            <div className="mt-3">
              <span
                className={`px-3 py-1 text-sm rounded-full ${
                  task.status === "completed"
                    ? "bg-green-100 text-green-700"
                    : task.status === "inprogress"
                    ? "bg-yellow-100 text-yellow-700"
                    : "bg-gray-200 text-gray-800"
                }`}
              >
                {task.status}
              </span>
            </div>
          </Link>
        ))}
      </div>

      {/* CREATE TASK MODAL */}
      {openModal && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded-xl shadow-xl w-96">
            <h2 className="text-2xl font-bold mb-4">Create New Task</h2>

            <form onSubmit={createTask}>
              <input
                type="text"
                placeholder="Task Title"
                className="border p-2 w-full mb-3 rounded"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
              />

              <input
                type="date"
                className="border p-2 w-full mb-3 rounded"
                value={deadline}
                onChange={(e) => setDeadline(e.target.value)}
                required
              />

              <input
                type="text"
                placeholder="Assigned To (Member Name)"
                className="border p-2 w-full mb-3 rounded"
                value={assignedTo}
                onChange={(e) => setAssignedTo(e.target.value)}
                required
              />

              <div className="flex justify-end gap-3 mt-4">
                <button
                  onClick={() => setOpenModal(false)}
                  type="button"
                  className="px-4 py-2 bg-gray-300 rounded hover:bg-gray-400"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
                >
                  Create Task
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
