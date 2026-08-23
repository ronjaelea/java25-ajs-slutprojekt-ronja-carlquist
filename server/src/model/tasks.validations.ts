import { body } from 'express-validator';

export const createTaskValidation = [
    body("title").exists().isString(),
    body("description").exists().isString(),
    body("category").exists().isIn(["backend", "frontend", "ux"])
]

export const assignTaskValidation = [
    body("person").exists().isString()
]

export const editTaskValidation = [
    body("title").exists().isString(),
    body("description").exists().isString(),
    body("category").exists().isIn(["backend", "frontend", "ux"]),
    body("person").optional().isString(),
    body("status").exists().isIn(["new", "in-progress", "done"])
]