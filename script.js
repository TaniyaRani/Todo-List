// Select Elements
const input = document.getElementById("todoInput");
const addBtn = document.getElementById("addBtn");
const todoList = document.getElementById("todoList");

let todos = JSON.parse(localStorage.getItem("todos")) || [];

// Display Todos
function displayTodos() {
    todoList.innerHTML = "";

    todos.forEach((todo, index) => {

        const li = document.createElement("li");
        li.className = "todo-item";

        if (todo.completed) {
            li.classList.add("completed");
        }

        li.innerHTML = `
            <span>${todo.text}</span>

            <div>

                <button class="completeBtn">
                    ${todo.completed ? "✅" : "✔️"}
                </button>

                <button class="deleteBtn">
                    🗑️
                </button>

            </div>
        `;

        // Complete Todo
        li.querySelector(".completeBtn").addEventListener("click", () => {
            todos[index].completed = !todos[index].completed;
            saveTodos();
            displayTodos();
        });

        // Delete Todo
        li.querySelector(".deleteBtn").addEventListener("click", () => {
            todos.splice(index, 1);
            saveTodos();
            displayTodos();
        });

        todoList.appendChild(li);
    });
}

// Save Local Storage
function saveTodos() {
    localStorage.setItem("todos", JSON.stringify(todos));
}

// Add Todo
addBtn.addEventListener("click", addTodo);

input.addEventListener("keypress", function(e) {

    if (e.key === "Enter") {
        addTodo();
    }

});

function addTodo() {

    const text = input.value.trim();

    if (text === "") {
        alert("Please enter a task");
        return;
    }

    todos.push({
        text: text,
        completed: false
    });

    saveTodos();
    displayTodos();

    input.value = "";
}

// Load Todos
displayTodos();