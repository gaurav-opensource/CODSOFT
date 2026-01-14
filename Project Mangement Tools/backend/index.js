import express from "express";
import dotenv from "dotenv";
import cors from "cors";

//Database Connection
import connectDB from "./config/db.js";

//Routes 
import authRoutes from "./routes/auth.Route.js";
import projectRoutes from "./routes/project.Route.js";
import taskRoutes from "./routes/task.Route.js";

dotenv.config();
connectDB();

//Express App Initialization
const app = express();

//Middleware
app.use(cors());
app.use(express.json());

//API Routes
app.use("/api/auth", authRoutes);
app.use("/api/projects", projectRoutes);
app.use("/api/tasks", taskRoutes);

//Server Listening
app.listen(process.env.PORT || 5000, () =>
  console.log(`Server running on port ${process.env.PORT}`)
);
