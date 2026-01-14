import express from "express";
import { protect } from "../middleware/auth.js";
import {
    createTask,
    getTasksByProject,
    updateTaskStatus,
    assignTask
} from "../controllers/taskController.js";

const router = express.Router();


// Task routes
router.post("/create", protect, createTask);
router.get("/:Id", protect, getTasksByProject);
router.put("/:id/status", protect, updateTaskStatus);
router.put("/:id/assign", protect, assignTask);

export default router;
