document.addEventListener("DOMContentLoaded", () => {
  let toDoInput = document.getElementById("input_type");
  let addBtnTask = document.getElementById("input_btn");
  let toDoList = document.getElementById("list");

  //   let tasks = []; // step 1

  let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

  tasks.forEach((task) => renderTasks(task));

  addBtnTask.addEventListener("click", () => {
    // step 1
    const taskText = toDoInput.value.trim();
    if (taskText === "") return;

    const newTask = {
      // step 1
      id: Date.now(),
      text: taskText,
      completed: false,
    };

    tasks.push(newTask); // step 1
    saveTasks(); // step 2
    renderTasks(newTask); // step 3
    toDoInput.value = ""; // step 1
    console.log(tasks); // step 1
  });

  function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }

  function renderTasks(task) {
    const li = document.createElement("li");
    li.setAttribute("data-id", task.id);
    if (task.completed) li.classList.add("completed");
    li.innerHTML = `
    <input type="checkbox" class = "check-box" unchecked />
    <span class = "task-text"> ${task.text} </span>
    <button type = "button" class = "delete-btn">❌</button>
    `;

    const checkbox = li.querySelector(".check-box");
    const deleteBtn = li.querySelector(".delete-btn");

    checkbox.addEventListener("change", () => {
      task.completed = checkbox.checked;
      if (task.completed) {
        li.classList.add("completed");
      } else {
        li.classList.remove("completed");
      }
      saveTasks();
    });

    deleteBtn.addEventListener("click", (e) => {
      tasks = tasks.filter((t) => t.id !== task.id);
      li.remove();
      saveTasks();
    })

    // checkbox.addEventListener("change", (e) => {
    //   e.stopPropagation(); // prevent toggle from firing
    //   tasks = tasks.filter((t) => t.id !== task.id);
    //   saveTasks();
    // });

    toDoList.appendChild(li);
  }
});
