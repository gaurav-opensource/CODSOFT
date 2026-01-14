import Project from "../models/Project.js";

// Create a new project
export const createProject = async (req, res) => {
  try {
    const { name, description, members, deadline } = req.body;

    // Validation
    if (!name || name.trim() === "") {
      return res.status(400).json({ message: "Project name is required" });
    }

    if (!description || description.trim() === "") {
      return res.status(400).json({ message: "Project description is required" });
    }

    if (members && !Array.isArray(members)) {
      return res.status(400).json({ message: "Members must be an array" });
    }

    const project = await Project.create({
      name,
      description,
      members: members || [],
      deadline: deadline || null,
      createdBy: req.user._id,
      tasks: [],
      progress: 0
    });

    console.log("New Project Created:", project);

    return res.status(201).json(project);

  } catch (error) {
    console.error("Create Project Error:", error);
    return res.status(500).json({ message: "Server error" });
  }
};


// Get all projects for the logged-in user
export const getMyProjects = async (req, res) => {
  try {
    const projects = await Project.find({ members: req.user._id });
    if (projects.length === 0) {
      return res.status(404).json({ message: "No projects found" });
    }
    return res.status(200).json(projects);

  } catch (error) {
    console.error("Get Projects Error:", error);
    return res.status(500).json({ message: "Server error" });
  }
};



// Update project status
export const updateProjectStatus = async (req, res) => {
  try {
    const { status } = req.body;

    // Allow only valid status
    const validStatus = ["active", "completed", "archived"];

    if (!validStatus.includes(status)) {
      return res.status(400).json({ message: "Invalid project status" });
    }

    const project = await Project.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    );

    if (!project) {
      return res.status(404).json({ message: "Project not found" });
    }

    return res.status(200).json(project);

  } catch (error) {
    console.error("Update Project Error:", error);
    return res.status(500).json({ message: "Server error" });
  }
};
