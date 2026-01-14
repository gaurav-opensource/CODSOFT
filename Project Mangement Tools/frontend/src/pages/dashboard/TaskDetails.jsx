import React, { useEffect, useState } from "react";
import axios from "axios";
import { useParams } from "react-router-dom";

export default function TaskDetails() {
  const { id } = useParams();

  const [task, setTask] = useState({});
  const [loading, setLoading] = useState(true);

  // Editable fields
  const [title, setTitle] = useState("");
  const [assignedTo, setAssignedTo] = useState("");
  const [deadline, setDeadline] = useState("");
  const [description, setDescription] = useState("");

  useEffect(() => {
    loadTask();
  }, []);

  const loadTask = async () => {
    const res = await axios.get(`${axiosClient.defaults.baseURL}/tasks/${id}`);
    setTask(res.data);

    // Pre-fill inputs
    setTitle(res.data.title);
    setAssignedTo(res.data.assignedTo);
    setDeadline(res.data.deadline?.slice(0, 10));
    setDescription(res.data.description || "");

    setLoading(false);
  };

  // Update Task Status
  const updateStatus = async (status) => {
    await axios.put(`${axiosClient.defaults.baseURL}/tasks/${id}/status`, { status });
    loadTask();
  };

  // Update Full Task Info
  const updateTask = async (e) => {
    e.preventDefault();

    await axios.put(`/api/tasks/${id}`, {
      title,
      assignedTo,
      deadline,
      description
    });

    loadTask();
    alert("Task updated successfully!");
  };

  if (loading) return <p className="p-8 text-gray-600">Loading task...</p>;

  return (
    <div className="p-8 bg-gray-100 min-h-screen">
      {/* HEADER */}
      <div className="bg-white shadow p-6 rounded-xl mb-6 border-l-4 border-blue-600">
        <h1 className="text-3xl font-bold">{task.title}</h1>
        <p className="text-gray-600 mt-1">Task ID: {task._id}</p>
      </div>

      {/* MAIN GRID */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

        {/* LEFT SECTION — DETAILS */}
        <div className="lg:col-span-2 bg-white p-6 shadow rounded-xl">

          <h2 className="text-2xl font-bold mb-4">Task Information</h2>

          <form onSubmit={updateTask}>

            {/* Title */}
            <label className="block text-gray-700 font-medium mb-1">
              Task Title
            </label>
            <input
              className="w-full border p-2 rounded mb-4"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />

            {/* Assigned To */}
            <label className="block text-gray-700 font-medium mb-1">
              Assigned To
            </label>
            <input
              className="w-full border p-2 rounded mb-4"
              value={assignedTo}
              onChange={(e) => setAssignedTo(e.target.value)}
            />

            {/* Deadline */}
            <label className="block text-gray-700 font-medium mb-1">
              Deadline
            </label>
            <input
              type="date"
              className="w-full border p-2 rounded mb-4"
              value={deadline}
              onChange={(e) => setDeadline(e.target.value)}
            />

            {/* Description */}
            <label className="block text-gray-700 font-medium mb-1">
              Description / Notes
            </label>
            <textarea
              className="w-full border p-2 rounded mb-4 h-28"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Write task details, notes or updates here..."
            />

            <button
              type="submit"
              className="bg-blue-600 text-white px-5 py-2 rounded shadow hover:bg-blue-700"
            >
              Save Changes
            </button>
          </form>
        </div>

        {/* RIGHT SECTION — STATUS */}
        <div className="bg-white p-6 shadow rounded-xl">
          <h2 className="text-xl font-bold mb-4">Task Status</h2>

          <div className="space-y-4">
            <button
              onClick={() => updateStatus("todo")}
              className={`w-full py-2 rounded text-left px-4 ${
                task.status === "todo"
                  ? "bg-gray-900 text-white"
                  : "bg-gray-200"
              }`}
            >
              ⭕ To Do
            </button>

            <button
              onClick={() => updateStatus("inprogress")}
              className={`w-full py-2 rounded text-left px-4 ${
                task.status === "inprogress"
                  ? "bg-yellow-600 text-white"
                  : "bg-yellow-200"
              }`}
            >
              🟡 In Progress
            </button>

            <button
              onClick={() => updateStatus("completed")}
              className={`w-full py-2 rounded text-left px-4 ${
                task.status === "completed"
                  ? "bg-green-600 text-white"
                  : "bg-green-200"
              }`}
            >
              🟢 Completed
            </button>
          </div>

          {/* Current status UI */}
          <div className="mt-6 p-3 bg-gray-100 rounded">
            <p className="text-sm text-gray-600">Current Status:</p>
            <p className="font-bold text-lg capitalize">{task.status}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
