const now = new Date();
const daysInMonth = new Date(now.getFullYear(), now.getMonth() + 1, 0).getDate();
const monthName = now.toLocaleString("default", { month: "long" });

// [NEW] Store today's day number (e.g., 9) and short month name (e.g., "Dec") for easy comparison
const todayDate = now.getDate();
const shortMonth = now.toLocaleString("default", { month: "short" });

// Load saved tasks or start with an empty list
let tasks = JSON.parse(localStorage.getItem("monthlyTasks")) || [];

const daySelect = document.getElementById("daySelect");
const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");
const tableBody = document.getElementById("completedTableBody");

// 1. Show current month & fill day dropdown (1 to 28/29/30/31)
document.getElementById("monthLabel").textContent = `${monthName} (${daysInMonth} Days)`;

for (let d = 1; d <= daysInMonth; d++) {
  // [UPDATED] Check if loop day 'd' matches today's actual calendar date
  const isToday = d === todayDate;

  // [NEW] Add "(Today)" label and short month name if it's today's date (e.g., "Dec 9 (Today)")
  const dayLabel = isToday ? `${shortMonth} ${d} (Today)` : `Day ${d}`;

  // [UPDATED] Automatically select today's option and display the custom label
  daySelect.innerHTML += `<option value="${d}" ${isToday ? "selected" : ""}>${dayLabel}</option>`;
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

    // [NEW] Check if this table row is today so we can highlight it and label it "(Today)"
    const isToday = d === todayDate;
    const rowStyle = isToday ? 'style="background-color: #e8f0fe;"' : "";
    const rowDayText = isToday ? `Day ${d} (Today)` : `Day ${d}`;

    // [UPDATED] Apply the highlight style and "(Today)" text to today's row in the table
    tableBody.innerHTML += `
      <tr ${rowStyle}>
        <td><strong>${rowDayText}</strong></td>
        <td>${badges || "—"}</td>
        <td>${count} done</td>
      </tr>
    `;
  }
}

// Update list when day changes & run on page load
daySelect.onchange = showTasks;
showTasks();
