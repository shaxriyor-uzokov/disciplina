const addTask = document.querySelector("#add-new-task");
const addButton = document.querySelector("#add-task-button");
const allTasks = document.querySelector("#tasks");
const completedTasks = document.querySelector("#completed-tasks");

addButton.addEventListener("click", function () {
  if (addTask.value.trim() === "") {
    alert("Vazifa kiriting!");
    return;
  }

  let newTask = document.createElement("div");
  let taskName = document.createElement("p");
  let completedBtn = document.createElement("button");
  let deleteBtn = document.createElement("button");
  let editingBtn = document.createElement("button");

  taskName.textContent = addTask.value;
  completedBtn.textContent = "Bajarildi";
  deleteBtn.textContent = "O'chirish";
  editingBtn.textContent = "Tahrirlash";

  allTasks.append(newTask);
  newTask.append(taskName);
  newTask.append(completedBtn);
  newTask.append(deleteBtn);
  newTask.append(editingBtn);

  addTask.value = "";

  completedBtn.addEventListener("click", function () {
    taskName.classList.add("task-name");

    completedTasks.append(newTask);

    completedBtn.remove();
    editingBtn.remove();
  });

  deleteBtn.addEventListener("click", function () {
    newTask.remove();
  });

  editingBtn.addEventListener("click", function () {
    let editInp = document.createElement("input");
    let completedBtn = document.createElement("button");

    editInp.value = taskName.textContent;
    completedBtn.textContent = "Tahrirlandi";

    taskName.after(editInp);
    editInp.after(completedBtn);

    taskName.remove();

    completedBtn.addEventListener("click", function () {
      if (editInp.value.trim() === "") {
        alert("Tahrirlash uchun yozing!");
        return;
      }
      taskName.textContent = editInp.value;
      editInp.remove();
      completedBtn.remove();
    });
  });
});
