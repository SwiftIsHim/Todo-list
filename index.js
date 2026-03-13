let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function loadTasks() {
  let list = document.getElementById("list");
  list.innerHTML = "";
  tasks.forEach((task, index) => {
    let li = document.createElement("li");
    if (task.completed) li.classList.add("completed");

    let span = document.createElement("span");
    span.innerText = task.text;

    let buttonsDiv = document.createElement("div");
    buttonsDiv.className = "buttons";

    let editBtn = document.createElement("button");
    editBtn.innerText = "Edit";
    editBtn.className = "edit-btn";

    let completeBtn = document.createElement("button");
    completeBtn.innerText = "Complete";
    completeBtn.className = "complete-btn";

    let deleteBtn = document.createElement("button");
    deleteBtn.innerText = "Delete";
    deleteBtn.className = "delete-btn";

    editBtn.onclick = function () {
      let newText = prompt("Edit your task:", span.innerText);
      if (newText !== null && newText.trim() !== "") {
        span.innerText = newText.trim();
        tasks[index].text = newText.trim();
        saveTasks();
      }
    };

    completeBtn.onclick = function () {
      li.classList.toggle("completed");
      tasks[index].completed = !tasks[index].completed;
      saveTasks();
    };

    deleteBtn.onclick = function () {
      li.remove();
      tasks.splice(index, 1);
      saveTasks();
      loadTasks();
    };

    buttonsDiv.appendChild(editBtn);
    buttonsDiv.appendChild(completeBtn);
    buttonsDiv.appendChild(deleteBtn);

    li.appendChild(span);
    li.appendChild(buttonsDiv);
    list.appendChild(li);
  });
}

function addTask() {
  let taskInput = document.getElementById("task");
  let text = taskInput.value;

  if (text === "") return;

  let task = { text: text.trim(), completed: false };
  tasks.push(task);
  saveTasks();

  loadTasks();

  taskInput.value = "";
}

window.onload = loadTasks;
