import axiosClient from "./axiosClient";

const projectApi = {

  // CREATE NEW PROJECT
  createProject: (data) => 
    axiosClient.post("/projects/create", data),

  // GET ALL PROJECTS OF LOGGED-IN USER
  getMyProjects: () => 
    axiosClient.get("/api/projects/my"),

  // UPDATE PROJECT STATUS
  updateProjectStatus: (id, status) =>
    axiosClient.put(`/api/projects/${id}/status`, { status }),
};

export default projectApi;
