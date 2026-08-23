import { Router, Request, Response } from "express";
import * as db from "../database/database.controller";
import * as val from "../model/tasks.validations";
import { validationResult } from "express-validator";

export const taskRouter = Router();

// GET /api/tasks
taskRouter.get("/", (req: Request, res: Response) => {
    const tasks = db.getAllTasks();
    res.status(200).json(tasks);
});

// POST /api/tasks
taskRouter.post("/", val.createTaskValidation, (req: Request, res: Response) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        res.status(400).json({ errors: errors.array() });
        return;
    }
    const newTask = db.createTask(req.body);
    res.status(201).json(newTask);
});

// PATCH /api/tasks/:id/assign
taskRouter.patch("/:id/assign", val.assignTaskValidation, (req: Request, res: Response) => {
    const id = parseInt(req.params.id as string, 10);
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        res.status(400).json({ errors: errors.array() });
        return;
    }
    const assignedTask = db.assignTask(id, req.body.person);
    if (!assignedTask) {
        res.status(404).json({ message: `Task not found` });
        return;
    }
    res.status(200).json(assignedTask);
});

// PATCH /api/tasks/:id/complete
taskRouter.patch("/:id/complete", (req: Request, res: Response) => {
    const id = parseInt(req.params.id as string, 10);
    const completedTask = db.completeTask(id);
    if (!completedTask) {
        res.status(404).json({ message: `Task not found` });
        return;
    }
    res.status(200).json(completedTask);
});

// PATCH /api/tasks/:id
taskRouter.patch("/:id", val.editTaskValidation, (req: Request, res: Response) => {
    const id = parseInt(req.params.id as string, 10);
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        res.status(400).json({ errors: errors.array() });
        return;
    }
    const updatedTask = db.editTask(id, req.body);
    if (!updatedTask) {
        res.status(404).json({ message: `Task not found` });
        return;
    }
    res.status(200).json(updatedTask);
});

// DELETE /api/tasks/:id
taskRouter.delete("/:id", (req: Request, res: Response) => {
    const id = parseInt(req.params.id as string, 10);
        // db.deleteTask returnerar ej ngt objekt att skicka i body,
        // checkar därför om den resulterat i ngn ändring för att kunna skicka rätt statuskod
    const deleted: boolean = db.deleteTask(id);
    if (!deleted) {
        res.status(404).json({ message: `Task not found `});
        return;
    }
    res.status(204).send();
});