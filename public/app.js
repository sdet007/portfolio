const API_URL = 'http://localhost:3000';

// State
let isLoginMode = true;

// DOM Elements
const authView = document.getElementById('auth-view');
const dashboardView = document.getElementById('dashboard-view');
const authForm = document.getElementById('auth-form');
const authError = document.getElementById('auth-error');
const toggleAuthBtn = document.getElementById('toggle-auth');
const submitBtn = document.getElementById('submit-btn');
const taskForm = document.getElementById('task-form');
const taskInput = document.getElementById('task-input');
const taskList = document.getElementById('task-list');
const logoutBtn = document.getElementById('logout-btn');

// --- AUTH LOGIC ---

function getToken() {
    return localStorage.getItem('token');
}

function checkAuth() {
    const token = getToken();
    if (token) {
        showDashboard();
    } else {
        showAuth();
    }
}

function showAuth() {
    authView.classList.remove('hidden');
    dashboardView.classList.add('hidden');
}

function showDashboard() {
    authView.classList.add('hidden');
    dashboardView.classList.remove('hidden');
    fetchTasks();
}

toggleAuthBtn.addEventListener('click', () => {
    isLoginMode = !isLoginMode;
    submitBtn.textContent = isLoginMode ? 'Login' : 'Register';
    toggleAuthBtn.textContent = isLoginMode ? 'Need an account? Register' : 'Have an account? Login';
    authError.classList.add('hidden');
});

authForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    const endpoint = isLoginMode ? '/login' : '/register';

    try {
        const res = await fetch(`${API_URL}${endpoint}`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email, password })
        });

        const data = await res.json();

        if (!res.ok) throw new Error(data.message || 'Something went wrong');

        if (isLoginMode) {
            localStorage.setItem('token', data.token);
            checkAuth();
        } else {
            alert('Registration Successful! Please Login.');
            toggleAuthBtn.click();
        }
    } catch (err) {
        authError.textContent = err.message;
        authError.classList.remove('hidden');
    }
});

logoutBtn.addEventListener('click', () => {
    localStorage.removeItem('token');
    checkAuth();
});

// --- TASK LOGIC ---

async function fetchTasks() {
    const token = getToken();
    try {
        const res = await fetch(`${API_URL}/tasks`, {
            headers: { 'Authorization': `Bearer ${token}` }
        });
        const tasks = await res.json();
        renderTasks(tasks);
    } catch (err) {
        console.error('Failed to fetch tasks', err);
    }
}

function renderTasks(tasks) {
    taskList.innerHTML = '';
    tasks.forEach(task => {
        const li = document.createElement('li');
        li.className = 'task-item';
        li.innerHTML = `
            <input type="checkbox" 
                   ${task.completed ? 'checked' : ''} 
                   onchange="toggleTask(${task.id}, this.checked)"
                   style="width: auto; margin-bottom: 0; margin-right: 10px;">
            <span class="task-title ${task.completed ? 'task-completed' : ''}">${task.title}</span>
            <button class="danger" onclick="deleteTask(${task.id})">Delete</button>
        `;
        taskList.appendChild(li);
    });
}

taskForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const title = taskInput.value;
    const token = getToken();

    try {
        const res = await fetch(`${API_URL}/tasks`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            },
            body: JSON.stringify({ title })
        });

        if (res.ok) {
            taskInput.value = '';
            // Optimistic update or refetch? Let's refetch for simplicity
            fetchTasks();
        }
    } catch (err) {
        alert('Failed to add task');
    }
});

// Expose functions to window for onclick handlers
window.toggleTask = async (id, isChecked) => {
    const token = getToken();
    try {
        const res = await fetch(`${API_URL}/tasks/${id}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            },
            body: JSON.stringify({ completed: isChecked })
        });

        if (res.ok) {
            fetchTasks(); // Refresh list to update styles
        } else {
            alert('Failed to update task');
        }
    } catch (err) {
        console.error(err);
        alert('Error updating task');
    }
};

window.deleteTask = async (id) => {
    const token = getToken();
    try {
        const res = await fetch(`${API_URL}/tasks/${id}`, {
            method: 'DELETE',
            headers: { 'Authorization': `Bearer ${token}` }
        });

        if (res.ok) {
            fetchTasks();
        } else {
            const data = await res.json();
            alert(data.message);
        }
    } catch (err) {
        alert('Failed to delete task');
    }
};

// Start
checkAuth();
