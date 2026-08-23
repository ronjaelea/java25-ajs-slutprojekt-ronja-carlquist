import { body } from 'express-validator';

export const createTaskValidation = [
    body("title").exists().isString().trim().notEmpty(),
    body("description").optional().isString(),
    body("category").exists().isIn(["backend", "frontend", "ux"])
]

export const assignTaskValidation = [
    body("person").exists().isString().trim().notEmpty()
]

export const editTaskValidation = [
    body("title").exists().isString().trim().notEmpty(),
    body("description").optional().isString(),
    body("category").exists().isIn(["backend", "frontend", "ux"]),
    body("person") // om status är new blir person null i controllern
        .if(body("status").isIn(['in-progress', 'done']))
        .exists()
        .isString()
        .trim()
        .notEmpty(),
    body("status").exists().isIn(["new", "in-progress", "done"])
]