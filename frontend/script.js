const API_URL = "http://127.0.0.1:8000/todos/";

let editingId = null; // store which ID we are editing

// Load ToDos
async function loadTodos() {
    const res = await fetch(API_URL);
    const data = await res.json();

    const list = document.getElementById("todoList");
    list.innerHTML = "";

    data.forEach(todo => {
        list.innerHTML += `
            <div class="todo-item">
                <b>${todo.title}</b>
                <p>${todo.description}</p>
                <p>Status: ${todo.completed ? "✅ Completed" : "⏳ Pending"}</p>

                <button onclick="openEdit(${todo.id}, '${todo.title}', '${todo.description}', ${todo.completed})">
                    Edit
                </button>

                <button onclick="markCompleted(${todo.id}, '${todo.title}', '${todo.description}')">
                    Mark Completed
                </button>

                <button onclick="deleteTodo(${todo.id})">Delete</button>
            </div>
        `;
    });
}

// Create a ToDo
async function createTodo() {
    const title = document.getElementById("title").value;
    const description = document.getElementById("description").value;

    if (!title.trim()) {
        alert("Title cannot be empty");
        return;
    }

    const res = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title, description })
    });

    if (res.ok) {
        loadTodos();
        document.getElementById("title").value = "";
        document.getElementById("description").value = "";
    }
}

// Open Edit Popup
function openEdit(id, title, description, completed) {
    editingId = id;
    document.getElementById("editTitle").value = title;
    document.getElementById("editDescription").value = description;

    document.getElementById("editPopup").style.display = "block";
}

// Save Edit
async function saveEdit() {
    const newTitle = document.getElementById("editTitle").value;
    const newDescription = document.getElementById("editDescription").value;

    await fetch(API_URL + editingId, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
            title: newTitle,
            description: newDescription,
            completed: false
        })
    });

    closePopup();
    loadTodos();
}

// Close Popup
function closePopup() {
    document.getElementById("editPopup").style.display = "none";
}

// Mark Completed
async function markCompleted(id, title, description) {
    await fetch(API_URL + id, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
            title,
            description,
            completed: true
        })
    });

    loadTodos();
}

// Delete ToDo
async function deleteTodo(id) {
    await fetch(API_URL + id, { method: "DELETE" });
    loadTodos();
}

// Load initially
loadTodos();
