
    const input = document.getElementById("task-input");
const addBtn = document.getElementById("add-btn");
const taskList = document.getElementById("task-list");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

renderTasks();

// Ajouter une tâche
addBtn.addEventListener("click", () => {
  const text = input.value.trim();
  if (!text) return alert("Veuillez écrire une tâche !");
  tasks.push({ text, completed: false });
  input.value = "";
  saveAndRender();
});

// Événement pour marquer terminé ou supprimer
taskList.addEventListener("click", (e) => {
  const index = e.target.dataset.index;

  // Si on clique sur le bouton supprimer
  if (e.target.classList.contains("delete-btn")) {
    tasks.splice(index, 1);
    saveAndRender();
    return;
  }

  // Si on clique sur le texte de la tâche
  if (e.target.tagName === "LI") {
    tasks[index].completed = !tasks[index].completed;
    saveAndRender();
  }
});

function saveAndRender() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
  renderTasks();
}

function renderTasks() {
  taskList.innerHTML = "";
  tasks.forEach((task, i) => {
    const li = document.createElement("li");
    li.textContent = task.text;
    li.dataset.index = i;
    if (task.completed) li.classList.add("completed");

    // Bouton supprimer
    const delBtn = document.createElement("button");
    delBtn.textContent = "🗑️";
    delBtn.classList.add("delete-btn");
    delBtn.dataset.index = i;

    li.appendChild(delBtn);
    taskList.appendChild(li);
  });
}
