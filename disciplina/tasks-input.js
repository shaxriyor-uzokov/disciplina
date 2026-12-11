const addTask = document.querySelector("#add-new-task");
const addButton = document.querySelector("#add-task-button");
const allTasks = document.querySelector("#tasks");
const completedTasks = document.querySelector("#completed-tasks");

const todayTasks = document.querySelector("#today-tasks");
const pastTasks = document.querySelector("#past-tasks");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function render() {
  localStorage.setItem("tasks", JSON.stringify(tasks));

  allTasks.textContent = "";
  completedTasks.textContent = "";

  allTasks.classList.add("all-tasks");
  completedTasks.classList.add("completed-tasks");

  let natija = tasks.filter(function (task) {
    return task.sana === window.tanlanganSana;
  });

  natija.forEach(function (task) {
    let newTask = document.createElement("div");
    let taskBtn = document.createElement("div");
    let blurEffect = document.createElement("div");
    let nameBox = document.createElement("div");
    let taskName = document.createElement("p");

    newTask.classList.add("task");
    taskBtn.classList.add("task-btn");
    nameBox.classList.add("name-box");
    taskName.classList.add("task-name");
    taskName.textContent = task.matn;

    let deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    deleteBtn.classList.add("delete-btn");

    let aslIndex = tasks.findIndex(function (item) {
      return item === task;
    });

    deleteBtn.addEventListener("click", function () {
      tasks.splice(aslIndex, 1);
      render();
    });

    let completedBtn = document.createElement("button");
    completedBtn.innerHTML = '<i class="ri-check-fill"></i>';
    completedBtn.classList.add("completed-btn");

    completedBtn.addEventListener("click", function () {
      task.bajarildi = true;
      render();
    });

    newTask.append(nameBox);
    nameBox.append(blurEffect, taskName);

    if (!task.bajarildi) {
      taskBtn.append(completedBtn);
    }

    taskBtn.append(deleteBtn);
    newTask.append(taskBtn);

    if (task.bajarildi) {
      blurEffect.classList.add("blur-green");
      completedTasks.append(newTask);
    } else {
      blurEffect.classList.add("blur-yellow");
      allTasks.append(newTask);
    }
  });
}

addButton.addEventListener("click", function () {
  let matn = addTask.value.trim();

  if (matn === "") {
    alert("Vazifa Kiritnmadingiz!");
    return;
  }

  sana = window.tanlanganSana;

  tasks.push({ matn: matn, bajarildi: false, sana: sana });
  addTask.value = "";
  render();
});

render();
