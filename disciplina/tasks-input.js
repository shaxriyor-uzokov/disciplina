const addTask = document.querySelector("#add-new-task");
const addButton = document.querySelector("#add-task-button");
const allTasks = document.querySelector("#tasks");
const completedTasks = document.querySelector("#completed-tasks");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function render() {
  localStorage.setItem("tasks", JSON.stringify(tasks));

  allTasks.textContent = "";
  completedTasks.textContent = "";

  tasks.forEach(function (task, index) {
    let newTask = document.createElement("div");
    let taskBtn = document.createElement("div");
    let taskName = document.createElement("p");

    newTask.classList.add("task");
    taskBtn.classList.add("task-btn");
    taskName.textContent = task.matn;

    let deleteBtn = document.createElement("button");
    deleteBtn.innerHTML = '<i class="ri-delete-bin-fill"></i>';
    deleteBtn.classList.add("delete-btn");

    deleteBtn.addEventListener("click", function () {
      tasks.splice(index, 1);
      render();
    });

    let completedBtn = document.createElement("button");
    completedBtn.innerHTML = '<i class="ri-check-fill"></i>';
    completedBtn.classList.add("completed-btn");

    completedBtn.addEventListener("click", function () {
      task.bajarildi = true;
      render();
    });

    let editingBtn = document.createElement("button");
    editingBtn.innerHTML = '<i class="ri-edit-fill"></i>';
    editingBtn.classList.add("editing-btn");

    editingBtn.addEventListener("click", function () {
      let editInp = document.createElement("input");
      let trueBtn = document.createElement("button");
      trueBtn.innerHTML = '<i class="ri-save-fill"></i>';
      trueBtn.classList.add("true-btn");

      editInp.value = task.matn;

      newTask.after(editInp);
      editInp.after(trueBtn);

      trueBtn.addEventListener("click", function () {
        task.matn = editInp.value;
        render();
      });
    });

    newTask.append(taskName);

    if (!task.bajarildi) {
      taskBtn.append(completedBtn, editingBtn);
    }

    taskBtn.append(deleteBtn);
    newTask.append(taskBtn);

    if (task.bajarildi) {
      taskName.classList.add("task-name");
      completedTasks.append(newTask);
    } else {
      allTasks.append(newTask);
    }

    allTasks.classList.add("all-tasks");
    completedTasks.classList.add("completed-tasks");
  });
}

addButton.addEventListener("click", function () {
  let matn = addTask.value.trim();

  if (matn === "") {
    alert("Vazifa Kiritnmadingiz!");
    return;
  }

  tasks.push({ matn: matn, bajarildi: false });
  addTask.value = "";
  render();
});

render();
