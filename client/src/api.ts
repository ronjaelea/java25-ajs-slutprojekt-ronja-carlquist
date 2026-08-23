import * as types from './types';

export const fetchAllTasks = async () => {
    const response = await fetch('http://localhost:3000/api/tasks');
    if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
    }
    return response.json();
}

export const createTask = async (task: types.NewTask) => {
    try {
        const response = await fetch('http://localhost:3000/api/tasks', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(task),
        });

        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        const createdTask = await response.json();
        console.log('Task created:', createdTask);
        return createdTask;
    } catch (error) {
        console.error('Error creating task:', error);
        throw error;
    }
}

export const assignTask = async (person: string, id: number) => {
    try {
        const response = await fetch(`http://localhost:3000/api/tasks/${id}/assign`, {
            method: 'PATCH',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ person }),
        });

        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        const assignedTask = await response.json();
        return assignedTask;
    } catch (error) {
        console.error('Error assigning task:', error);
        throw error;
    }
}

export const completeTask = async (id: number) => {
        try {
        const response = await fetch(`http://localhost:3000/api/tasks/${id}/complete`, {
            method: 'PATCH',
        });

        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        const completedTask = await response.json();
        return completedTask;
    } catch (error) {
        console.error('Error completing task:', error);
        throw error;
    }
}

export const editTask = async (task: types.EditTask, id: number) => {
    try {
        const response = await fetch(`http://localhost:3000/api/tasks/${id}`, {
            method: 'PATCH',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(task),
        });

        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        const updatedTask = await response.json();
        return updatedTask;
    } catch (error) {
        console.error('Error editing task:', error);
        throw error;
    }
}

export const deleteTask = async (id: number) => {
    try {
        const response = await fetch(`http://localhost:3000/api/tasks/${id}`, {
            method: 'DELETE',
        });

        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
    } catch (error) {
        console.error('Task could not be deleted:', error);
        throw error;
    }
}