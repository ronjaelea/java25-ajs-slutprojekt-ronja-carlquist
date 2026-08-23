/**
 * timestamp uppdateras vid varje ändring
 * omvandlas till Date i controller, eller i frontend
 * ISO 8601 format, ex "2024-06-01T12:00:00Z"
 */

export type Task = {
    id: number;
    title: string;
    description: string;
    category: 'backend' | 'frontend' | 'ux';
    person: string | null;
    status: 'new' | 'in-progress' | 'done';
    timestamp: string; // ISO 8601 format
}

export type NewTask = {
    title: string;
    description: string;
    category: 'backend' | 'frontend' | 'ux';
}

export type EditTask = {
    title: string;
    description: string;
    category: 'backend' | 'frontend' | 'ux';
    person: string | null;
    status: 'new' | 'in-progress' | 'done';
}