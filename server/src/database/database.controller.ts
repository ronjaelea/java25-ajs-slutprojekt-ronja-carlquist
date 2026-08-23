/**
 * en function per operation, varje funktion:
 * ta in data från frontend, samma datatyper som i tasks.types
 * anropa rätt sql-statement
 * returnera data till frontend via router
 * 
 * motsvarar ungefär DAO i Javakurserna
 */

import * as statements from "./database.statements";
import * as types from "../model/tasks.types";


export const getTaskById = (id: number): types.Task | undefined => {
    const task = statements.getTaskByIdStmt.get(id) as types.Task | undefined;
    return task;
}

export const getAllTasks = (): types.Task[] => {
    const tasks = statements.getAllTasksStmt.all() as types.Task[];
    return tasks;
}

export const createTask = (task: types.NewTask): types.Task | undefined => {
    const result = statements.createTaskStmt.run(task.title, task.description, task.category);
    const newTaskId = result.lastInsertRowid as number;
    const newTask = getTaskById(newTaskId);
    return newTask;
}

export const assignTask = (id: number, person: string): types.Task | undefined => {
    statements.assignTaskStmt.run(person, id);
    const assignedTask = getTaskById(id);
    return assignedTask;
}

export const completeTask = (id: number): types.Task | undefined => {
    statements.completeTaskStmt.run(id);
    const completedTask = getTaskById(id);
    return completedTask;
}

export const editTask = (id: number, task: types.EditTask): types.Task | undefined => {
        // person ska alltid vara null om status === new
    const person = task.status === 'new' ? null : task.person;
    statements.editTaskStmt.run(task.title, task.description, task.category, person, task.status, id);
    const updatedTask = getTaskById(id);
    return updatedTask;
}

export const deleteTask = (id: number): boolean => {
    const result = statements.deleteTaskStmt.run(id);
    return result.changes > 0;
        // returnerar för att kunna bekräfta att ändring faktiskt skett
}