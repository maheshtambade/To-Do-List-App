const now = new Date();
const daysInMonth = new Date(now.getFullYear(), now.getMonth() + 1, 0).getDate();
const monthName = now.toLocaleString("default", { month: "long" });

// Load saved tasks or start with an empty list
let tasks = JSON.parse(localStorage.getItem("monthlyTasks")) || [];

const daySelect = document.getElementById("daySelect");
const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");
const tableBody = document.getElementById("completedTableBody");

// 1. Show current month & fill day dropdown (1 to 28/29/30/31)
document.getElementById("monthLabel").textContent = `${monthName} (${daysInMonth} Days)`;

for (let d = 1; d <= daysInMonth; d++) {
  const isToday = d === now.getDate() ? "selected" : "";
  daySelect.innerHTML += `<option value="${d}" ${isToday}>Day ${d}</option>`;
}

// 2. Save and refresh screen
function updateApp() {
  localStorage.setItem("monthlyTasks", JSON.stringify(tasks));
  showTasks();
}

// 3. Add a new task
function addTask() {
  const text = taskInput.value.trim();
  if (!text) return;

  tasks.push({
    text: text,
    day: Number(daySelect.value),
    done: false
  });

  taskInput.value = "";
  updateApp();
}

// 4. Toggle complete/incomplete or delete
function toggleTask(index) {
  tasks[index].done = !tasks[index].done;
  updateApp();
}

function deleteTask(index) {
  tasks.splice(index, 1);
  updateApp();
}

// 5. Display active tasks & completed table
function showTasks() {
  const selectedDay = Number(daySelect.value);
  taskList.innerHTML = "";
  tableBody.innerHTML = "";

  // Show pending tasks for selected day
  tasks.forEach((task, index) => {
    if (task.day === selectedDay && !task.done) {
      taskList.innerHTML += `
        <li>
          <input type="checkbox" onchange="toggleTask(${index})">
          <span>${task.text}</span>
          <button onclick="deleteTask(${index})">✖</button>
        </li>
      `;
    }
  });

  // Show completed tasks table for Days 1 to N
  for (let d = 1; d <= daysInMonth; d++) {
    let badges = "";
    let count = 0;

    tasks.forEach((task, index) => {
      if (task.day === d && task.done) {
        count++;
        badges += `<span class="completed-badge">${task.text} <button class="undo-btn" onclick="toggleTask(${index})">↺</button></span> `;
      }
    });

    tableBody.innerHTML += `
      <tr>
        <td><strong>Day ${d}</strong></td>
        <td>${badges || "—"}</td>
        <td>${count} done</td>
      </tr>
    `;
  }
}

// Update list when day changes & run on page load
daySelect.onchange = showTasks;
showTasks();
