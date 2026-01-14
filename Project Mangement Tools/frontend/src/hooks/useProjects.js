import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import projectApi from "../api/projectApi";

export function useProjects() {
  const queryClient = useQueryClient();

  // Fetch all projects
  const projectsQuery = useQuery({
    queryKey: ["projects"],
    queryFn: projectApi.getMyProjects,
  });

  // Create new project
  const createProjectMutation = useMutation({
    mutationFn: projectApi.createProject,
    onSuccess: () => {
      queryClient.invalidateQueries(["projects"]);
    },
  });

  // Update project status
  const updateStatusMutation = useMutation({
    mutationFn: ({ id, status }) =>
      projectApi.updateProjectStatus(id, status),
    onSuccess: () => {
      queryClient.invalidateQueries(["projects"]);
    },
  });

  return {
    projectsQuery,
    createProject: createProjectMutation.mutateAsync,
    updateStatus: updateStatusMutation.mutateAsync,
  };
}
