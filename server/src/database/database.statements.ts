import { db } from "./database.config";


export const getTaskByIdStmt = db.prepare(`
    SELECT * FROM Tasks
    WHERE id = ?
`);

export const getAllTasksStmt = db.prepare(`
    SELECT * FROM Tasks
`);

export const createTaskStmt = db.prepare(`
    INSERT INTO Tasks (title, description, category, status, timestamp)
    VALUES (?, ?, ?, 'new', datetime('now'))
`);

export const assignTaskStmt = db.prepare(`
    UPDATE Tasks
    SET
      person = ?,
      status = 'in-progress',
      timestamp = datetime('now')
    WHERE id = ?
`);

export const completeTaskStmt = db.prepare(`
    UPDATE Tasks
    SET
      status = 'done',
      timestamp = datetime('now')
    WHERE id = ?
`);

export const deleteTaskStmt = db.prepare(`
    DELETE FROM Tasks
    WHERE id = ?
`);

export const editTaskStmt = db.prepare(`
    UPDATE Tasks
    SET
      title = ?,
      description = ?,
      category = ?,
      person = ?,
      status = ?,
      timestamp = datetime('now')
    WHERE id = ?
`);