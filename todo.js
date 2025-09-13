let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function renderTasks() {
  const taskList = document.getElementById("task-list");
  taskList.innerHTML = "";

  tasks.forEach((task, index) => {
    const row = document.createElement("tr");

    row.innerHTML = `
      <td>${task.text}</td>
      <td>${new Date(task.date).toLocaleString()}</td>
      <td class="priority-${task.priority}">${task.priority}</td>
      <td>
        <button class="action-btn complete-btn" onclick="completeTask(${index})"><i class="fa-solid fa-check"></i></button>
        <button class="action-btn delete-btn" onclick="deleteTask(${index})"><i class="fa-solid fa-trash"></i></button>
      </td>
    `;

    if (task.completed) row.classList.add("completed");

    taskList.appendChild(row);
  });
}

function addTask() {
  const taskInput = document.getElementById("task-input");
  const dateInput = document.getElementById("task-date");
  const priorityInput = document.getElementById("task-priority");

  const taskText = taskInput.value.trim();
  const taskDate = dateInput.value;
  const taskPriority = priorityInput.value;

  if (taskText === "" || taskDate === "") {
    alert("Isi tugas dan tanggal terlebih dahulu!");
    return;
  }

  tasks.push({
    text: taskText,
    date: taskDate,
    priority: taskPriority,
    completed: false
  });

  localStorage.setItem("tasks", JSON.stringify(tasks));

  taskInput.value = "";
  dateInput.value = "";
  priorityInput.value = "Planned";

  renderTasks();
}

function completeTask(index) {
  tasks[index].completed = !tasks[index].completed;
  localStorage.setItem("tasks", JSON.stringify(tasks));
  renderTasks();
}

function deleteTask(index) {
  tasks.splice(index, 1);
  localStorage.setItem("tasks", JSON.stringify(tasks));
  renderTasks();
}

renderTasks();
