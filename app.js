const inputEl = document.getElementById("input");
const addBtnEl = document.getElementById("add-btn");
const todoList = document.getElementById("todo-list");

inputEl.addEventListener("keydown", function (e) {
  if (e.key === "Enter") {
    addTodo(inputEl.value);
  }
});
addBtnEl.addEventListener("click", function () {
  addTodo(inputEl.value);
});

function addTodo(inputValue) {
  if (inputValue.trim() !== "") {
    const newTodo = {
      text: inputValue,
      id: crypto.randomUUID(),
      completed: false,
    };
    const todos = JSON.parse(localStorage.getItem("todos")) || [];

    todos.push(newTodo);
    localStorage.setItem("todos", JSON.stringify(todos));
    createTodoElement(newTodo);
    inputEl.value = "";
    inputEl.focus();
  }
}

function createTodoElement(todo) {
  const todoEl = document.createElement("li");
  const textEl = document.createElement("span");
  const editEl = document.createElement("i");

  const deleteEl = document.createElement("i");
  const checkboxEl = document.createElement("input");
  checkboxEl.type = "checkbox";
  checkboxEl.checked = todo.completed;

  editEl.classList.add("fa-regular", "fa-pen-to-square");
  deleteEl.classList.add("fa-solid", "fa-trash");
  textEl.textContent = todo.text;

  checkboxEl.addEventListener("change", (e) =>
    changeTodoStatus(todo, e.target.checked),
  );
  editEl.addEventListener("click", () => editTodo(todo));
  editEl.classList.add("edit");
  deleteEl.addEventListener("click", () => deleteTodo(todo));
  deleteEl.classList.add("delete");
  todoEl.dataset.id = todo.id;
  todoEl.append(checkboxEl, textEl, editEl, deleteEl);
  todoList.appendChild(todoEl);
}

function deleteTodo(oldTodo) {
  const todos = JSON.parse(localStorage.getItem("todos")) || [];
  const updatedTodos = todos.filter((item) => oldTodo.id !== item.id);
  localStorage.setItem("todos", JSON.stringify(updatedTodos));
  document.querySelector(`[data-id="${oldTodo.id}"]`).remove();
}

function changeTodoStatus(todo, completed) {
  const todos = JSON.parse(localStorage.getItem("todos")) || [];
  const updatedTodos = todos.map((item) =>
    todo.id === item.id ? { ...item, completed } : item,
  );
  localStorage.setItem("todos", JSON.stringify(updatedTodos));
}

function editTodo(todo) {
  const newText = window.prompt("Edit todo:", todo.text);

  if (newText === null || !newText.trim()) {
    return;
  }
  const todos = JSON.parse(localStorage.getItem("todos")) || [];

  const updatedTodos = todos.map((item) =>
    item.id === todo.id ? { ...item, text: newText.trim() } : item,
  );

  localStorage.setItem("todos", JSON.stringify(updatedTodos));
  loadApp();
}
function loadApp() {
  todoList.innerHTML = "";
  const allTodos = JSON.parse(localStorage.getItem("todos")) || [];
  allTodos.forEach((todo) => createTodoElement(todo));
}
loadApp();
