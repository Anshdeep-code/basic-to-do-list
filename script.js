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
    toDoInput.value = ""; // step 1
    console.log(tasks); // step 1
  });

  function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }

  function renderTasks(task) {
    const li = document.createElement('li')
    li.innerHTML = `
    <span>${task.text}</span>
    `
  }
});
