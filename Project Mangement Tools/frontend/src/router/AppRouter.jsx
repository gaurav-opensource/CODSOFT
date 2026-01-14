import { Routes, Route } from "react-router-dom";
import ProtectedRoute from "../layouts/ProtectedRoute";

import Login from "../pages/auth/Login";
import Register from "../pages/auth/Register";

import Dashboard from "../pages/dashboard/Dashboard";
import ProjectDetails from "../pages/dashboard/ProjectDetails";
import KanbanBoard from "../pages/dashboard/KanbanBoard";

import NotFound from "../pages/notFound/NotFound";
import Home from "../pages/Home";
import TaskDetails from "../pages/dashboard/TaskDetails";


export default function AppRouter() {
  return (
    <Routes>

      {/* Public Routes */}
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      {/* Protected Routes */}
      <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            <Dashboard />
          </ProtectedRoute>
        }
      />

      <Route
        path="/project/:id"
        element={
          <ProtectedRoute>
            <ProjectDetails />
          </ProtectedRoute>
        }
      />

      <Route
        path="/project/:id/board"
        element={
          <ProtectedRoute>
            <KanbanBoard />
          </ProtectedRoute>
        }
      />

      <Route
        path="/task/:taskId"
        element={
          <ProtectedRoute>
            <TaskDetails />
          </ProtectedRoute>
        }
      />


      {/* 404 */}
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}
