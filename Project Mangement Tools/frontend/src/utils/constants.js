export const API_BASE_URL =
  import.meta.env.VITE_API_URL || "http://localhost:5000/api";

export const PRIORITY_OPTIONS = ["low", "medium", "high"];

export const TASK_STATUSES = [
  "todo",
  "in-progress",
  "review",
  "completed",
];
