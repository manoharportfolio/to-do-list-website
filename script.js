const hamburger = document.getElementById("hamburger");
const navMenu = document.getElementById("nav-menu");
const addBtn = document.getElementById("addBtn");
const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");


hamburger.addEventListener("click", () => {
  navMenu.classList.toggle("active");
});


addBtn.addEventListener("click", addTask);
taskInput.addEventListener("keypress", function (e) {
  if (e.key === "Enter") addTask();
});

function addTask() {
  const taskText = taskInput.value.trim();

  if (taskText === "") {
    alert("Please enter a task!");
    return;
  }

  const li = document.createElement("li");
  li.innerHTML = `
    <span>${taskText}</span>
    <button class="deleteBtn">X</button>
  `;

  taskList.appendChild(li);
  taskInput.value = "";


  li.addEventListener("click", function (e) {
    if (e.target.tagName === "SPAN") {
      li.classList.toggle("completed");
    }
  });


  li.querySelector(".deleteBtn").addEventListener("click", function () {
    li.remove();
  });
}




