document.addEventListener('DOMContentLoaded', () => {
  const taskInput = document.getElementById('taskInput');
  const deadlineInput = document.getElementById('deadlineInput');
  const addTaskBtn = document.getElementById('addTaskBtn');
  const taskList = document.getElementById('taskList');

  let tasks = JSON.parse(localStorage.getItem('tasks')) || [];

  function saveTasks() {
    localStorage.setItem('tasks', JSON.stringify(tasks));
  }

  function renderTasks() {
    taskList.innerHTML = '';
    tasks.forEach((task, index) => {
      const li = document.createElement('li');
      li.className = `task-item ${task.completed ? 'completed' : ''}`;

      li.innerHTML = `
        <div class="task-header">
          <span>${task.text}</span>
          <div class="task-buttons">
            <button onclick="toggleComplete(${index})">✅</button>
            <button onclick="editTask(${index})">✏️</button>
            <button onclick="deleteTask(${index})">🗑️</button>
          </div>
        </div>
        <div class="task-deadline">
          Deadline: ${task.deadline ? new Date(task.deadline).toLocaleString() : 'No deadline'}
        </div>
      `;
      taskList.appendChild(li);
    });
  }

  window.toggleComplete = function(index) {
    tasks[index].completed = !tasks[index].completed;
    saveTasks();
    renderTasks();
  };

  window.deleteTask = function(index) {
    tasks.splice(index, 1);
    saveTasks();
    renderTasks();
  };

  window.editTask = function(index) {
    const newText = prompt("Edit task:", tasks[index].text);
    const newDeadline = prompt("Edit deadline (YYYY-MM-DDTHH:MM):", tasks[index].deadline || "");
    if (newText !== null && newText.trim() !== "") {
      tasks[index].text = newText.trim();
    }
    if (newDeadline !== null) {
      tasks[index].deadline = newDeadline.trim();
    }
    saveTasks();
    renderTasks();
  };

  addTaskBtn.addEventListener('click', () => {
    const text = taskInput.value.trim();
    const deadline = deadlineInput.value;
    if (text) {
      tasks.push({ text, deadline, completed: false });
      saveTasks();
      renderTasks();
      taskInput.value = '';
      deadlineInput.value = '';
    }
  });

  renderTasks();
});
