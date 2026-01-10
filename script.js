let todos = JSON.parse(localStorage.getItem("todos")) || [];

function saveTodos() {
    localStorage.setItem("todos", JSON.stringify(todos));
}

function addTodo() {
    const input = document.getElementById("todoInput");
    if (!input || input.value.trim() === "") return;

    todos.push({ text: input.value, completed: false });
    input.value = "";
    saveTodos();
    renderTodos();
}

function toggleComplete(index) {
    todos[index].completed = !todos[index].completed;
    saveTodos();
    renderTodos();
}

function deleteTodo(index) {
    todos.splice(index, 1);
    saveTodos();
    renderTodos();
}

function renderTodos() {
    const list = document.getElementById("todoList");
    if (!list) return;

    list.innerHTML = "";
    todos.forEach((todo, index) => {
        const li = document.createElement("li");

        const span = document.createElement("span");
        span.textContent = todo.text;
        if (todo.completed) span.classList.add("completed");
        span.onclick = () => toggleComplete(index);

        const del = document.createElement("button");
        del.textContent = "X";
        del.className = "delete";
        del.onclick = () => deleteTodo(index);

        li.appendChild(span);
        li.appendChild(del);
        list.appendChild(li);
    });
}

function renderCompletedTodos() {
    const list = document.getElementById("completedList");
    if (!list) return;

    list.innerHTML = "";
    todos
        .filter(todo => todo.completed)
        .forEach(todo => {
            const li = document.createElement("li");
            li.textContent = todo.text;
            li.classList.add("completed");
            list.appendChild(li);
        });
}

renderTodos();