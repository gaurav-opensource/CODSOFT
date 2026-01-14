import { useState, useEffect } from "react";
import DashboardLayout from "../../layouts/DashboardLayout";
import axios from "axios";
import { Link } from "react-router-dom";
import axiosClient from "../../api/axiosClient";

export default function Dashboard() {
  const [projects, setProjects] = useState([]);
  const [openForm, setOpenForm] = useState(false);

  const [name, setName] = useState("");
  const [description, setDescription] = useState("");

  useEffect(() => {
    loadProjects();
  }, []);

  const loadProjects = async () => {
    const token = localStorage.getItem("token");
    const res = await axiosClient.get("/projects/get");
    setProjects(res.data);
  };

  const createProject = async (e) => {
    e.preventDefault();
    const token = localStorage.getItem("token");

    await axios.post(
      axiosClient.defaults.baseURL + "/projects/create",
      { name, description },
      { headers: { Authorization: `Bearer ${token}` } }
    );

    setOpenForm(false);
    setName("");
    setDescription("");
    loadProjects();
  };

  return (
    <DashboardLayout>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">📁 All Projects</h1>

        <button
          onClick={() => setOpenForm(true)}
          className="bg-blue-600 text-white px-4 py-2 rounded shadow hover:bg-blue-700"
        >
          + New Project
        </button>
      </div>

      {/* Create Project Modal */}
      {openForm && (
        <div className="fixed inset-0 bg-black/50 flex justify-center items-center">
          <div className="bg-white p-6 rounded-lg shadow-lg w-96">
            <h2 className="text-xl font-bold mb-4">Create New Project</h2>

            <form onSubmit={createProject}>
              <input
                type="text"
                placeholder="Project Name"
                className="w-full border p-2 mb-3 rounded"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />

              <textarea
                placeholder="Project Description"
                className="w-full border p-2 mb-3 rounded"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                required
              />

              <div className="flex justify-end gap-3">
                <button
                  onClick={() => setOpenForm(false)}
                  type="button"
                  className="px-4 py-2 bg-gray-300 rounded"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="px-4 py-2 bg-blue-600 text-white rounded"
                >
                  Create
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Project Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
        {projects.map((p) => (
          <Link
            to={`/project/${p._id}`}
            key={p._id}
            className="p-5 bg-white shadow rounded-lg hover:shadow-xl transition border-l-4 border-blue-600"
          >
            <h2 className="text-xl font-bold">{p.name}</h2>
            <p className="text-gray-600 mt-2">{p.description}</p>
          </Link>
        ))}
      </div>
    </DashboardLayout>
  );
}
