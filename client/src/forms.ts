import * as types from './types';
import * as api from './api';

const main = document.body.querySelector("main");


    // HJÄLPFUNKTIONER // 

const createFormShell = () => {
    const form = document.createElement("form");
    form.classList.add('task-form');

    const upperWrap = document.createElement("div");
    const lowerWrap = document.createElement("div");
    lowerWrap.classList.add('form-btns');

    return { form, upperWrap, lowerWrap }
}

const createCancelButton = (form: HTMLFormElement) => {
    const cancelButton = document.createElement("button");
    cancelButton.type = "button";
    cancelButton.classList.add("cancel-button");
    cancelButton.textContent = "Cancel";

    cancelButton.addEventListener("click", () => {
        form.remove();
        const main = document.body.querySelector("main");
        main?.classList.remove("faded");
    });

    return cancelButton;
}

const createSubmitButton = (text: string) =>  {
    const submitButton = document.createElement("button");
    submitButton.type = "submit";
    submitButton.classList.add("submit-button");
    submitButton.innerText = text;

    return submitButton;
}

const createTextInput = (name: string, placeholder: string) => {
    const label = document.createElement('label');
    const input = document.createElement('input');

    label.innerText = name.charAt(0).toUpperCase() + name.slice(1);
    label.htmlFor = name;

    input.id = name;
    input.placeholder = placeholder;
    input.required = true;

    return { label, input }
}

const createCategorySelect = () => {
    const label = document.createElement('label');
    label.htmlFor = 'category';
    label.textContent = 'Category';

    const select = document.createElement("select");
    const categories: types.NewTask['category'][] = ['backend', 'frontend', 'ux'];
    categories.forEach((category) => {
        const option = document.createElement("option");
        option.value = category;
        option.textContent = category === 'backend' ? 'Backend' : category === 'frontend' ? 'Frontend' : 'UX';
        select.appendChild(option);
    });
    select.id = "category";
    select.required = true;

    return { label, select };
}


    // FORMULÄR //

export const addTaskForm = () => {
    const form = createFormShell().form;
    const upperWrap = createFormShell().upperWrap;
    const lowerWrap = createFormShell().lowerWrap;

    const header = document.createElement("h2");
    header.textContent = "New task";

    const title = createTextInput('title', 'Give your task a title');

    const description = createTextInput('description', 'Description (optional)');
    description.input.required = false;

    const category = createCategorySelect();
    
    upperWrap.append(
        header,
        title.label, title.input,
        description.label, description.input,
        category.label, category.select);
    lowerWrap.append(
        createCancelButton(form),
        createSubmitButton('Create task')
    );
    
    form.append(upperWrap, lowerWrap);
    
    form.addEventListener("submit", async (event) => {
        event.preventDefault();

        const newTask: types.NewTask = {
            title: title.input.value,
            description: description.input.value,
            category: category.select.value as types.NewTask['category'],
        };

        try {
            if (!title.input.value.trim()) {
                alert('Title cannot be blank');
                return;
            }
            await api.createTask(newTask);
            main?.classList.remove("faded");
            window.dispatchEvent(new CustomEvent('tasksUpdated'));
            form.remove();
        } catch (error) {
            alert('Something went wrong, could not create task. Reload page and try again.');
            return;
        }
    });

    return form;
}

export const assignTaskForm = (task: types.Task) => {
    const form = createFormShell().form;
    const upperWrap = createFormShell().upperWrap;
    const lowerWrap = createFormShell().lowerWrap;

    const header = document.createElement("h2");
    header.textContent = "Assign task";

    const info = document.createElement('p');
    info.textContent = `Task will be moved to In progress`
    info.classList.add('grey-text');

    const person = createTextInput('person', 'Assign this to someone…');

    upperWrap.append(
        header, info,
        person.label, person.input
    );
    lowerWrap.append(
        createCancelButton(form),
        createSubmitButton('Assign task')
    );

    form.append(upperWrap, lowerWrap);

    form.addEventListener("submit", async (event) => {
        event.preventDefault();

        const assignedPerson: string = person.input.value;
        const id: number = task.id;

        try {
            if (!person.input.value.trim()) {
                alert('Person cannot be blank, please enter a name');
                return;
            }
            await api.assignTask(assignedPerson, id);
            main?.classList.remove("faded");
            window.dispatchEvent(new CustomEvent('tasksUpdated'));
            form.remove();
        } catch (error) {
            alert(`Something went wrong. Make sure your input is not just blankspace or reload page and try again.`);
            return;
        }
    });

    return form;
}

export const completeTaskForm = (id: number) => {
    const form = createFormShell().form;
    const upperWrap = createFormShell().upperWrap;
    const lowerWrap = createFormShell().lowerWrap;

    const header = document.createElement("h3");
    header.textContent = "Do you want to complete this task?";

    upperWrap.append(header);
    lowerWrap.append(
        createCancelButton(form),
        createSubmitButton('Yes')
    );

    form.append(upperWrap, lowerWrap);

    form.addEventListener("submit", async (event) => {
        event.preventDefault();

        try {
            await api.completeTask(id);
            main?.classList.remove("faded");
            window.dispatchEvent(new CustomEvent('tasksUpdated'));
            form.remove();
        } catch (error) {
            alert('Something went wrong, could not complete task. Reload page and try again.');
        }
    });

    return form;
}

export const editTaskForm = (task: types.Task) => {
    const form = createFormShell().form;
    const upperWrap = createFormShell().upperWrap;
    const lowerWrap = createFormShell().lowerWrap;

    const header = document.createElement("h2");
    header.textContent = "Edit task";

    const title = createTextInput('title', 'Give your task a title');
    title.input.value = task.title;

    const description = createTextInput('description', 'Description (optional)')
    description.input.required = false;
    description.input.value = task.description;
    
    const category = createCategorySelect();
    category.select.value = task.category;

    const person = createTextInput('person', 'Assign this to someone…')
    person.input.value = task.person ?? '';

    const statusLabel = document.createElement('label');
    statusLabel.htmlFor = 'status';
    statusLabel.textContent = 'Status';

    const statusSelect = document.createElement('select');
    const statuses: types.EditTask['status'][] = ['new', 'in-progress', 'done'];

    statuses.forEach((status) => {
        const option = document.createElement("option");
        option.value = status;
        option.textContent = status === 'new' ? 'New' : status === 'in-progress' ? 'In progress' : 'Done';
        statusSelect.appendChild(option);
    });

    statusSelect.id = "status";
    statusSelect.value = task.status;
    statusSelect.required = true;

        // person ska inte vara tillgängligt om status är new (checkar även i backend)
    if (statusSelect.value === 'new') {
        person.input.value = '';
        person.input.placeholder = 'Person is not available when status is New';
        person.input.disabled = true;
    }
    
    statusSelect.addEventListener('change', () => {
    if (statusSelect.value === 'new') {
        person.input.value = '';
        person.input.placeholder = 'Person is not available with status New';
        person.input.disabled = true;
    } else {
        person.input.disabled = false;
        person.input.value = task.person ?? '';
        person.input.placeholder = 'Assign this to someone…';
    }
});

    const deleteButton = document.createElement('button');
    deleteButton.type = 'button';
    deleteButton.classList.add('delete-button');
    deleteButton.textContent = 'Delete';

    upperWrap.append(
        header,
        title.label, title.input,
        description.label, description.input,
        category.label, category.select,
        person.label, person.input,
        statusLabel, statusSelect);
    lowerWrap.append(
        createCancelButton(form),
        deleteButton,
        createSubmitButton('Save changes')
    );
    form.append(upperWrap, lowerWrap);
    
    deleteButton.addEventListener("click", () => {
        form.remove();
        const id: number = task.id;
        document.body.appendChild(deleteTaskForm(id));
    });

    form.addEventListener("submit", async (event) => {
        event.preventDefault();

        const editedTask: types.EditTask = {
            title: title.input.value,
            description: description.input.value,
            category: category.select.value as types.EditTask['category'],
            person: person.input.value,
            status: statusSelect.value as types.EditTask['status'],
        };

        const id: number = task.id;

        try {
            if (!title.input.value.trim()) {
                alert('Title cannot be blank');
                return;
            }
            if (statusSelect.value !== 'new' && !person.input.value.trim()) {
                alert('Person cannot be blank');
                return;
            }
            await api.editTask(editedTask, id);
            main?.classList.remove("faded");
            window.dispatchEvent(new CustomEvent('tasksUpdated'));
            form.remove();
        } catch (error) {
            alert('Something went wrong, could not edit task. Reload page and try again.');
        }
    });

    return form;
}

export const deleteTaskForm = (id: number) => {
    const form = createFormShell().form;
    const upperWrap = createFormShell().upperWrap;
    const lowerWrap = createFormShell().lowerWrap;

    const header = document.createElement("h3");
    header.textContent = "This task will be permanently deleted, are you sure?";

    const deleteButton = createSubmitButton('Delete');
    deleteButton.className = 'delete-button';

    upperWrap.append(header);
    lowerWrap.append(
        createCancelButton(form),
        deleteButton
    );
    form.append(upperWrap, lowerWrap);

    form.addEventListener("submit", async (event) => {
        event.preventDefault();

        try {
            await api.deleteTask(id);
            main?.classList.remove("faded");
            window.dispatchEvent(new CustomEvent('tasksUpdated'));
            form.remove();
        } catch (error) {
            alert('Something went wrong, could not delete task. Reload page and try again.');
        }
    });

    return form;
}