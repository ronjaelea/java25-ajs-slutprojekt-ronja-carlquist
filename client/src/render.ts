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
    const taskCard = document.createElement("div");
    
    const title = document.createElement("h3");
    const description = document.createElement("p");
    const category = document.createElement("p");
    const person = document.createElement("p");
    const timestamp = document.createElement("p");
    
    title.textContent = task.title;
    description.textContent = task.description;
    description.classList.add('grey-text');
    category.textContent = task.category === 'backend' ? 'Backend' : task.category === 'frontend' ? 'Frontend' : 'UX';
    person.textContent = task.person != null ? `Person: ${task.person}` : null;
    timestamp.textContent = task.status === 'new' ? `Added: ${task.timestamp}` : `Updated: ${task.timestamp}`;
    timestamp.textContent = task.status === 'new' ? `Added: ${formatTimestamp(task.timestamp)}` : `Updated: ${formatTimestamp(task.timestamp)}`;

    const cardBtns = document.createElement("div");
    cardBtns.classList.add('card-btns');

    const editButton = document.createElement("button");
    editButton.textContent = "Edit";

    const actionButton = document.createElement("button");
    if (task.status === 'new') {
        actionButton.textContent = "Assign";
    } else if (task.status === 'in-progress') {
        actionButton.textContent = "Complete";
    } else if (task.status === 'done') {
        actionButton.textContent = "Clear";
    }

    editButton?.addEventListener("click", () => {
        const editTaskForm = forms.editTaskForm(task);
        if (editTaskForm) {
            document.body.appendChild(editTaskForm);
            main?.classList.add("faded");
        }
    });

    actionButton?.addEventListener("click", () => {
        let actionForm;
        if (task.status === 'new') {
            actionForm = forms.assignTaskForm(task);
        } else if (task.status === 'in-progress') {
            actionForm = forms.completeTaskForm(task.id);
        } else if (task.status === 'done') {
            actionForm = forms.deleteTaskForm(task.id);
        }

        if (actionForm) {
            document.body.appendChild(actionForm);
            main?.classList.add("faded");
        }
    });

    cardBtns.append(actionButton, editButton);
    
    taskCard.append(title, description, category, person, timestamp, cardBtns);
    taskCard.classList.add("task-card");

    if (task.status === 'new') {
        taskCard.classList.add("new");
    } else if (task.status === 'in-progress') {
        taskCard.classList.add("in-progress");
    } else if (task.status === 'done') {
        taskCard.classList.add("done");
    }

    return taskCard;
}

export const renderTasks = (tasks: types.Task[]) => {
    const statuses = ['new', 'in-progress', 'done'];
    const column = (status: string) => {
        return document.getElementById(status);
    }
        // rensar kolumnerna (undviker att dubletter renderas), skriver ut rubriker för status
    statuses.forEach(status => {
        const col = column(status);
        if (col) col.innerHTML = `<h2>${status.charAt(0).toUpperCase() + status.slice(1)}</h2>`;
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

    // knapp för att skapa ny task
const addTaskBtn = document.getElementById("create-task-btn");
const main = document.body.querySelector("main");
addTaskBtn?.addEventListener("click", () => {
    const createTaskForm = forms.createTaskForm();
    if (createTaskForm) {
        document.body.appendChild(createTaskForm);
        main?.classList.add("faded");
    }
});