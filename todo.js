let taskList = document.getElementById("taskList");
let taskInput = document.getElementById("taskInput");

loadTasks();
updateCounter();

function addTask() {
  let text = taskInput.value.trim();
  if (text === "") return;

  createTaskElement(text, false);
  saveTasks();
  taskInput.value = "";
}

function createTaskElement(text, isDone) {
  let li = document.createElement("li");

  let span = document.createElement("span");
  span.innerText = text;
  span.style.cursor = "pointer";
  if (isDone) span.style.textDecoration = "line-through";

  span.onclick = function () {
    span.style.textDecoration =
      span.style.textDecoration === "line-through" ? "none" : "line-through";
    saveTasks();
  };

  let delBtn = document.createElement("button");
  delBtn.innerText = "حذف";
  delBtn.style.background = "#ef4444";
  delBtn.style.padding = "5px 10px";
  delBtn.onclick = function () {
    li.remove();
    saveTasks();
  };

  li.appendChild(span);
  li.appendChild(delBtn);
  taskList.appendChild(li);
}

function saveTasks() {
  let tasks = [];
  document.querySelectorAll("#taskList li").forEach(function (li) {
    let span = li.querySelector("span");
    tasks.push({
      text: span.innerText,
      done: span.style.textDecoration === "line-through"
    });
  });
  localStorage.setItem("tasks", JSON.stringify(tasks));
  updateCounter();
}

function loadTasks() {
  let saved = localStorage.getItem("tasks");
  if (!saved) return;
  JSON.parse(saved).forEach(function (task) {
    createTaskElement(task.text, task.done);
  });
}

function updateCounter() {
  let all = document.querySelectorAll("#taskList li");
  let done = 0;
  all.forEach(function (li) {
    if (li.querySelector("span").style.textDecoration === "line-through") {
      done++;
    }
  });
  let remaining = all.length - done;
  document.getElementById("counter").innerText = `المتبقي: ${remaining} | المنجز: ${done}`;
}
function clearAll() {
  taskList.innerHTML = "";
  saveTasks();
}
taskInput.addEventListener("keydown", function (event) {
  if (event.key === "Enter") {
    addTask();
  }
});