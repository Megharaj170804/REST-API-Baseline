const userForm = document.getElementById('userForm');
const usersContainer = document.getElementById('usersContainer');
const nameInput = document.getElementById('name');
const emailInput = document.getElementById('email');

const API_BASE = 'http://localhost:3000';

document.addEventListener('DOMContentLoaded', loadUsers);

userForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const name = nameInput.value.trim();
    const email = emailInput.value.trim();

    if (!name || !email) return;

    try {
        const response = await fetch(`${API_BASE}/users`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ name, email }),
        });

        if (response.ok) {
            showMessage('User created successfully!', 'success');
            nameInput.value = '';
            emailInput.value = '';
            loadUsers();
        } else {
            const error = await response.json();
            showMessage(`Error: ${error.error}`, 'error');
        }
    } catch (error) {
        showMessage('Network error occurred', 'error');
    }
});

async function loadUsers() {
    usersContainer.innerHTML = '<p class="loading">Loading users...</p>';

    try {
        const response = await fetch(`${API_BASE}/users`);
        const users = await response.json();

        displayUsers(users);
    } catch (error) {
        usersContainer.innerHTML = '<p class="error">Failed to load users</p>';
    }
}

function displayUsers(users) {
    if (users.length === 0) {
        usersContainer.innerHTML = '<p>No users found. Add some users above!</p>';
        return;
    }

    usersContainer.innerHTML = users.map(user => `
        <div class="user-card" data-id="${user.id}">
            <div class="user-info">
                <h3>${user.name}</h3>
                <p>${user.email}</p>
            </div>
            <div class="user-actions">
                <button class="edit-btn" onclick="editUser(${user.id}, '${user.name}', '${user.email}')">Edit</button>
                <button class="delete-btn" onclick="deleteUser(${user.id})">Delete</button>
            </div>
        </div>
    `).join('');
}

function editUser(id, currentName, currentEmail) {
    const userCard = document.querySelector(`[data-id="${id}"]`);
    userCard.innerHTML = `
        <form class="edit-form" onsubmit="updateUser(event, ${id})">
            <input type="text" value="${currentName}" required>
            <input type="email" value="${currentEmail}" required>
            <button type="submit">Update</button>
            <button type="button" onclick="cancelEdit(${id}, '${currentName}', '${currentEmail}')">Cancel</button>
        </form>
    `;
}

async function updateUser(e, id) {
    e.preventDefault();
    const form = e.target;
    const name = form.elements[0].value.trim();
    const email = form.elements[1].value.trim();

    try {
        const response = await fetch(`${API_BASE}/users/${id}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ name, email }),
        });

        if (response.ok) {
            showMessage('User updated successfully!', 'success');
            loadUsers();
        } else {
            const error = await response.json();
            showMessage(`Error: ${error.error}`, 'error');
        }
    } catch (error) {
        showMessage('Network error occurred', 'error');
    }
}

function cancelEdit(id, name, email) {
    const userCard = document.querySelector(`[data-id="${id}"]`);
    userCard.innerHTML = `
        <div class="user-info">
            <h3>${name}</h3>
            <p>${email}</p>
        </div>
        <div class="user-actions">
            <button class="edit-btn" onclick="editUser(${id}, '${name}', '${email}')">Edit</button>
            <button class="delete-btn" onclick="deleteUser(${id})">Delete</button>
        </div>
    `;
}

async function deleteUser(id) {
    if (!confirm('Are you sure you want to delete this user?')) return;

    try {
        const response = await fetch(`${API_BASE}/users/${id}`, {
            method: 'DELETE',
        });

        if (response.ok) {
            showMessage('User deleted successfully!', 'success');
            loadUsers();
        } else {
            const error = await response.json();
            showMessage(`Error: ${error.error}`, 'error');
        }
    } catch (error) {
        showMessage('Network error occurred', 'error');
    }
}

function showMessage(message, type) {
    const existingMessage = document.querySelector('.success, .error');
    if (existingMessage) {
        existingMessage.remove();
    }

    const messageDiv = document.createElement('div');
    messageDiv.className = type;
    messageDiv.textContent = message;

    const container = document.querySelector('.container');
    container.insertBefore(messageDiv, container.firstChild);

    setTimeout(() => {
        messageDiv.remove();
    }, 3000);
}