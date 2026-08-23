import * as api from './api';
import * as render from './render';

const loadTasks = async () => {
    try {
        const tasks = await api.fetchAllTasks();
        render.renderTasks(tasks);
    } catch (error) {
        let msg;
        if (error instanceof TypeError) {
            msg = 'Could not connect to server';
        } else {
            msg = 'Failed to load tasks, try reloading the page';
        }
        const main = document.querySelector('main');
        main?.remove();
        const message = document.createElement('h1');
        message.innerText = msg;
        message.classList.add('grey-text');
        document.body.append(message);
    }
}

loadTasks();

    // custom event som triggas vid varje form submit ist för redirect 
window.addEventListener('tasksUpdated', () => loadTasks());