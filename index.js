const inputEl = document.querySelector(".js-name");
const dateEl = document.querySelector(".js-date");
const todoListEl = document.querySelector(".js-todo-list");
const addBtn = document.querySelector(".js-add-button");
const filtersEl = document.querySelector(".filters");
const emptyEl = document.querySelector(".js-empty");

const FILTER_STORAGE_KEY = "todo-filter";

let editingId = null;

function updateActiveFilterUI() {
  const buttons = filtersEl.querySelectorAll(".js-filter");

  buttons.forEach((btn) => {
    const isActive = btn.dataset.filter === currentFilter;
    btn.classList.toggle("is-active", isActive);
  });
}

function updateFilterCounts() {
  const totalCount = todos.length;
  const activeCount = todos.filter((todo) => !todo.completed).length;
  const completedCount = totalCount - activeCount;

  const buttons = filtersEl.querySelectorAll(".js-filter");

  buttons.forEach((btn) => {
    const label = btn.dataset.label;
    const type = btn.dataset.filter;

    let count = totalCount;
    if (type === "active") count = activeCount;
    if (type === "completed") count = completedCount;

    btn.textContent = `${label} (${count})`;
  });
}

let currentFilter = localStorage.getItem(FILTER_STORAGE_KEY) || "all";

filtersEl.addEventListener("click", (event) => {
  const btn = event.target.closest(".js-filter");
  if (!btn) return;

  currentFilter = btn.dataset.filter;
  localStorage.setItem(FILTER_STORAGE_KEY, currentFilter);
  updateActiveFilterUI();
  renderTodos();
});

const todos = JSON.parse(localStorage.getItem("todos")) || [];
updateActiveFilterUI();
renderTodos();

function addTodo() {
  const name = inputEl.value.trim();
  const date = dateEl.value;

  if (!name) return;
  todos.push({ id: Date.now(), name, date, completed: false });
  localStorage.setItem("todos", JSON.stringify(todos));

  renderTodos();

  inputEl.value = "";
  dateEl.value = "";
  inputEl.focus();
}

addBtn.addEventListener("click", addTodo);

function handleEnterToAdd(event) {
  if (event.key === "Enter") {
    addTodo();
  }
}

inputEl.addEventListener("keydown", handleEnterToAdd);
dateEl.addEventListener("keydown", handleEnterToAdd);

function renderTodos() {
  todoListEl.innerHTML = "";

  let filteredTodos = todos;
  if (currentFilter === "active") {
    filteredTodos = todos.filter((todo) => !todo.completed);
  } else if (currentFilter === "completed") {
    filteredTodos = todos.filter((todo) => todo.completed);
  }

  filteredTodos.forEach((todo) => {
    const li = document.createElement("li");

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = todo.completed;
    checkbox.classList.add("js-toggle");
    checkbox.dataset.id = todo.id;

    if (todo.id === editingId) checkbox.disabled = true;

    li.appendChild(checkbox);

    if (todo.id === editingId) {
      // --- Edit mode: input + Save/Cancel ---
      const editInput = document.createElement("input");
      editInput.type = "text";
      editInput.value = todo.name;
      editInput.classList.add("js-edit-input");
      editInput.dataset.id = todo.id;

      li.appendChild(editInput);
      setTimeout(() => editInput.focus(), 0);

      const saveBtn = document.createElement("button");
      saveBtn.type = "button";
      saveBtn.textContent = "Save";
      saveBtn.classList.add("js-save");
      saveBtn.dataset.id = todo.id;

      const cancelBtn = document.createElement("button");
      cancelBtn.type = "button";
      cancelBtn.textContent = "Cancel";
      cancelBtn.classList.add("js-cancel");
      cancelBtn.dataset.id = todo.id;

      li.appendChild(saveBtn);
      li.appendChild(cancelBtn);
    } else {
      // --- Normal mode: text + Edit/Delete ---
      const text = document.createElement("span");
      text.textContent = todo.date ? `${todo.name} - ${todo.date}` : todo.name;
      if (todo.completed) text.classList.add("completed");
      li.appendChild(text);

      const editBtn = document.createElement("button");
      editBtn.type = "button";
      editBtn.textContent = "Edit";
      editBtn.classList.add("js-edit");
      editBtn.dataset.id = todo.id;

      const deleteBtn = document.createElement("button");
      deleteBtn.type = "button";
      deleteBtn.textContent = "Delete";
      deleteBtn.classList.add("js-delete");
      deleteBtn.dataset.id = todo.id;

      li.appendChild(editBtn);
      li.appendChild(deleteBtn);
    }

    todoListEl.appendChild(li);
  });

  emptyEl.hidden = filteredTodos.length !== 0;
  updateFilterCounts();
}

todoListEl.addEventListener("keydown", (event) => {
  todoListEl.addEventListener("keydown", (event) => {
    if (!event.target.classList.contains("js-edit-input")) return;

    const input = event.target;
    const li = input.closest("li");
    const id = Number(input.dataset.id);

    if (event.key === "Escape") {
      editingId = null;
      renderTodos();
      return;
    }

    if (event.key === "Enter") {
      const newName = input.value.trim();
      if (!newName) return;

      const todo = todos.find((t) => t.id === id);
      if (!todo) return;

      todo.name = newName;
      localStorage.setItem("todos", JSON.stringify(todos));

      editingId = null;
      renderTodos();
    }
  });
});

todoListEl.addEventListener("click", (event) => {
  const saveButton = event.target.closest(".js-save");
  if (saveButton) {
    const saveButton = event.target.closest(".js-save");
    if (saveButton) {
      const id = Number(saveButton.dataset.id);

      const li = saveButton.closest("li");
      const input = li?.querySelector(".js-edit-input");
      if (!input) return;

      const newName = input.value.trim();
      if (!newName) return;

      const todo = todos.find((t) => t.id === id);
      if (!todo) return;

      todo.name = newName;
      localStorage.setItem("todos", JSON.stringify(todos));

      editingId = null;
      renderTodos();
      return;
    }
  }

  const cancelButton = event.target.closest(".js-cancel");
  if (cancelButton) {
    editingId = null;
    renderTodos();
    return;
  }

  const editButton = event.target.closest(".js-edit");
  if (editButton) {
    const id = Number(editButton.dataset.id);

    editingId = editingId === id ? null : id;

    renderTodos();
    return;
  }

  if (!event.target.classList.contains("js-delete")) return;

  const id = Number(event.target.dataset.id);
  const index = todos.findIndex((todo) => todo.id === id);
  if (index === -1) return;
  todos.splice(index, 1);

  localStorage.setItem("todos", JSON.stringify(todos));
  renderTodos();
});

todoListEl.addEventListener("change", (event) => {
  if (!event.target.classList.contains("js-toggle")) return;

  const id = Number(event.target.dataset.id);

  const todo = todos.find((t) => t.id === id);
  if (!todo) return;
  todo.completed = event.target.checked;

  localStorage.setItem("todos", JSON.stringify(todos));
  renderTodos();
});
