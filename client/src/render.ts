import * as types from './types';
import * as forms from './forms';

    // hjälpfunktion för att rendera timestamp snyggare än bara en string
const formatTimestamp = (timestamp: string): string => {
    const date = new Date(timestamp.replace(' ', 'T') + 'Z');
    return date.toLocaleString(undefined, {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    });
}

    // bygger själva korten
const createTaskCard = (task: types.Task): HTMLElement => {
    const taskCard = document.createElement('div');
    
    const title = document.createElement('h3');
    const description = document.createElement('p');
    const category = document.createElement('p');
    const person = document.createElement('p');
    const timestamp = document.createElement('p');
    
    title.textContent = task.title;
    description.textContent = task.description;
    category.textContent = task.category === 'backend' ? 'Backend' : task.category === 'frontend' ? 'Frontend' : 'UX';
    category.classList.add('grey-text');
    person.textContent = task.person != null ? `Assigned to: ${task.person}` : null;
    timestamp.textContent = task.status === 'new' ? `Added: ${formatTimestamp(task.timestamp)}` : `Updated: ${formatTimestamp(task.timestamp)}`;
    timestamp.classList.add('grey-text');

        // varje kort har två knappar varav en beror på status
    const editButton = document.createElement('button');
    editButton.textContent = 'Edit';

    const customButton = document.createElement('button');
    if (task.status === 'new') {
        customButton.textContent = 'Assign';
    } else if (task.status === 'in-progress') {
        customButton.textContent = 'Complete';
    } else if (task.status === 'done') {
        customButton.textContent = 'Clear';
    }
    
    editButton?.addEventListener('click', () => {
        const editTaskForm = forms.editTaskForm(task);
        if (editTaskForm) {
            document.body.appendChild(editTaskForm);
            main?.classList.add('faded');
        }
    });

    customButton?.addEventListener('click', () => {
        let form;
        if (task.status === 'new') {
            form = forms.assignTaskForm(task);
        } else if (task.status === 'in-progress') {
            form = forms.completeTaskForm(task.id);
        } else if (task.status === 'done') {
            form = forms.deleteTaskForm(task.id);
        }

        if (form) {
            document.body.appendChild(form);
            main?.classList.add('faded');
        }
    });

    const buttons = document.createElement('div');
    buttons.append(customButton, editButton);
    
    const expand = document.createElement('div');
    expand.classList.add('card-expand');
    expand.append(timestamp, buttons)
    
    taskCard.append(title, description, category, person, expand);
    taskCard.classList.add('task-card');

        // klasser för att placera i rätt kolumn
    if (task.status === 'new') {
        taskCard.classList.add('new');
    } else if (task.status === 'in-progress') {
        taskCard.classList.add('in-progress');
    } else if (task.status === 'done') {
        taskCard.classList.add('done');
    }

    return taskCard;
}

export const renderTasks = (tasks: types.Task[]) => {
    const statuses = ['new', 'in-progress', 'done'];
    const headers = ['New', 'In progress', 'Done'];
    const column = (status: string) => {
        return document.getElementById(status);
    }
        // rensar kolumnerna, skriver ut rubriker för status
    let i = 0;
    statuses.forEach(status => {
        const col = column(status);
        if (col) col.innerHTML = `<h2>${headers.at(i)}</h2>`;
        i++;
    });
        // renderar alla befintliga uppgifter i respektive kolumn
    tasks.forEach((task: types.Task) => {
        const taskCard = createTaskCard(task);
        if (taskCard.classList.contains('new')) {
            column('new')?.appendChild(taskCard);
        } else if (taskCard.classList.contains('in-progress')) {
            column('in-progress')?.appendChild(taskCard);
        } else if (taskCard.classList.contains('done')) {
            column('done')?.appendChild(taskCard);
        }
    });
}

    // knapp för att lägga till task
const addTaskBtn = document.getElementById('create-task-btn');
const main = document.body.querySelector('main');
addTaskBtn?.addEventListener('click', () => {
    const createTaskForm = forms.addTaskForm();
    if (createTaskForm) {
        document.body.appendChild(createTaskForm);
        main?.classList.add('faded');
    }
});