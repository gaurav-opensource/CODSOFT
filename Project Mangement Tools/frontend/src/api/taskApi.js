import axiosClient from "./axiosClient";

const taskApi = {
  createTask: (data) => axiosClient.post("/tasks", data),

  getTasksByProject: (projectId) =>
    axiosClient.get(`/tasks/${projectId}`),

  updateStatus: (taskId, status) =>
    axiosClient.put(`/tasks/${taskId}/status`, { status }),

  assignTask: (taskId, assignedTo) =>
    axiosClient.put(`/tasks/${taskId}/assign`, { assignedTo }),
};

export default taskApi;
