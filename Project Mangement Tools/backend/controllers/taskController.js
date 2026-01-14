import Task from "../models/Task.js";

//Create a new task
export const createTask = async (req, res) => {
  try {
    const { projectId, title, description, assignedTo, deadline } = req.body;

    console.log("Create Task Request Body:", req.body);

    // Validation
    if (!projectId) {
      return res.status(400).json({ message: "Project ID is required" });
    }

    if (!title || title.trim() === "") {
      return res.status(400).json({ message: "Task title is required" });
    }

    if (!deadline) {
      return res.status(400).json({ message: "Task deadline is required" });
    }

    // Create task
    const task = new Task({
      projectId,
      title,
      description: description || "",
      assignedTo: assignedTo || null,
      deadline,
      status: "todo"
    });

    await task.save();

    return res.status(201).json({
      success: true,
      message: "Task created successfully",
      task
    });

  } catch (error) {
    console.error("Create Task Error:", error);
    return res.status(500).json({ message: "Server error" });
  }
};



// Get tasks by project ID
export const getTasksByProject = async (req, res) => {
  try {
    const { Id } = req.params;

    if (!Id) {
      return res.status(400).json({ message: "Project ID is required" });
    }

    const tasks = await Task.find({ Id }).populate("assignedTo", "name email");

    return res.status(200).json(tasks);

  } catch (error) {
    console.error("Fetch Tasks Error:", error);
    return res.status(500).json({ message: "Server error" });
  }
};




 //Update task status (todo → in-progress → completed)
export const updateTaskStatus = async (req, res) => {
  try {
    const { status } = req.body;

    const validStatus = ["todo", "in-progress", "completed"];

    if (!validStatus.includes(status)) {
      return res.status(400).json({ message: "Invalid task status" });
    }

    const task = await Task.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    );

    if (!task) {
      return res.status(404).json({ message: "Task not found" });
    }

    return res.status(200).json({
      success: true,
      message: "Task status updated",
      task
    });

  } catch (error) {
    console.error("Update Status Error:", error);
    return res.status(500).json({ message: "Server error" });
  }
};




// Assign a task to a user
export const assignTask = async (req, res) => {
  try {
    const { assignedTo } = req.body;

    if (!assignedTo) {
      return res.status(400).json({ message: "User ID is required to assign a task" });
    }

    const task = await Task.findByIdAndUpdate(
      req.params.id,
      { assignedTo },
      { new: true }
    );

    if (!task) {
      return res.status(404).json({ message: "Task not found" });
    }

    return res.status(200).json({
      success: true,
      message: "Task assigned successfully",
      task
    });

  } catch (error) {
    console.error("Assign Task Error:", error);
    return res.status(500).json({ message: "Server error" });
  }
};
