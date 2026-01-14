import express from "express";
import { protect } from "../middleware/auth.js";
import {
    createProject,
    getMyProjects,
    updateProjectStatus
} from "../controllers/projectController.js";

const router = express.Router();

// Project routes
router.post("/create", protect, createProject);
router.get("/get", getMyProjects);
router.put("/:id", protect, updateProjectStatus);

export default router;
