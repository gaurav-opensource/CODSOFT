import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import taskApi from "../api/taskApi";

export function useTasks(projectId) {
  const queryClient = useQueryClient();

  // Fetch tasks of a project
  const tasksQuery = useQuery({
    queryKey: ["tasks", projectId],
    queryFn: () => taskApi.getTasksByProject(projectId),
    enabled: !!projectId,
  });

  // Create task
  const createTaskMutation = useMutation({
    mutationFn: taskApi.createTask,
    onSuccess: () => {
      queryClient.invalidateQueries(["tasks", projectId]);
    },
  });

  // Update task status (Kanban drag & drop)
  const updateStatusMutation = useMutation({
    mutationFn: ({ id, status }) => taskApi.updateStatus(id, status),
    onSuccess: () => {
      queryClient.invalidateQueries(["tasks", projectId]);
    },
  });

  // Assign task to a user
  const assignUserMutation = useMutation({
    mutationFn: ({ id, assignedTo }) => taskApi.assignTask(id, assignedTo),
    onSuccess: () => {
      queryClient.invalidateQueries(["tasks", projectId]);
    },
  });

  return {
    tasksQuery,
    createTask: createTaskMutation.mutateAsync,
    updateStatus: updateStatusMutation.mutateAsync,
    assignUser: assignUserMutation.mutateAsync,
  };
}
