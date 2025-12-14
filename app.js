const btnAdd = document.getElementById("btnAdd");
const modal = document.getElementById("taskModal");
const closeModalBtn = document.getElementById("closeModal");
const form = document.getElementById("taskForm");
const tasksContainer = document.getElementById("tasksContainer");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let editId = null;

btnAdd.onclick = () => {
  modal.classList.remove("hidden");
  form.reset();
  editId = null;
};

closeModalBtn.onclick = () => {
  modal.classList.add("hidden");
};

form.onsubmit = e => {
  e.preventDefault();

  const task = {
    id: editId ?? Date.now(),
    title: title.value,
    description: description.value,
    date: date.value,
    subject: subject.value,
    priority: priority.value,
    status: "Pendiente"
  };

  if (editId) {
    tasks = tasks.map(t => t.id === editId ? task : t);
  } else {
    tasks.push(task);
  }

  saveTasks();
  renderTasks();
  modal.classList.add("hidden");
};


function renderTasks() {
  tasksContainer.innerHTML = "";

  tasks.forEach(task => {
    tasksContainer.innerHTML += `
      <div class="card">
        <h4>${task.title}</h4>
        <p>${task.description.slice(0, 60)}...</p>
        <small>📅 ${task.date}</small>
        <small>📘 ${task.subject}</small>
        <span class="priority ${task.priority}">
          ${task.priority.toUpperCase()}
        </span>

        <div class="card-buttons">
          <button onclick="editTask(${task.id})">✏️</button>
          <button onclick="deleteTask(${task.id})">🗑️</button>
        </div>
      </div>
    `;
  });
}

function editTask(id) {
  const task = tasks.find(t => t.id === id);

  title.value = task.title;
  description.value = task.description;
  date.value = task.date;
  subject.value = task.subject;
  priority.value = task.priority;

  editId = id;
  modal.classList.remove("hidden");
}

function deleteTask(id) {
  if (confirm("¿Eliminar esta tarea?")) {
    tasks = tasks.filter(t => t.id !== id);
    saveTasks();
    renderTasks();
  }
}

function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

renderTasks();
