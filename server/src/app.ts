// import express from "express";
import express, { Request, Response, NextFunction } from "express";
import cors from "cors";
import { taskRouter } from "./route/task.route";

// create the express app
export const app = express();

// register cors middleware
app.use(cors());

// register json middleware
app.use(express.json());

// mount the router (/api/tasks)
app.use("/api/tasks", taskRouter);

app.use((err: Error, req: Request, res: Response, next: NextFunction) => {
    console.error(err.stack);
    res.status(500).json({ message: 'Internal server error' });
});