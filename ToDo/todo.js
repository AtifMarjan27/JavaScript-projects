const todoList = document.querySelector(".todo-list");
const todoInput = document.querySelector(".todoInput");
const todoBtn = document.getElementById("todoBtn");
const allTask = document.querySelector(".allTask");
const clearAllBtn = document.getElementById("clearAllBtn");
const CountTask = document.querySelector(".Count");
const Complete = document.querySelector("#filter-completed");
const Incomplete = document.querySelector("#filter-incomplete");
const FilterAll = document.querySelector("#filter-all");

let Task = JSON.parse(localStorage.getItem("task")) || [];
let EditTaskIndex = null;
const users = [
  {
    id: Math.floor(Math.random() * 10000),
    name: "John Doe",
    email: "johndoe@example.com",
    isApproved: true,
    image: "https://randomuser.me/api/portraits/men/1.jpg",
  },
  {
    id: Math.floor(Math.random() * 10000),
    name: "Jane Smith",
    email: "janesmith@example.com",
    isApproved: false,
    image: "https://randomuser.me/api/portraits/women/2.jpg",
  },
  {
    id: Math.floor(Math.random() * 10000),
    name: "Robert Johnson",
    email: "robertjohnson@example.com",
    isApproved: true,
    image: "https://randomuser.me/api/portraits/men/3.jpg",
  },
  {
    id: Math.floor(Math.random() * 10000),
    name: "Emily Davis",
    email: "emilydavis@example.com",
    isApproved: false,
    image: "https://randomuser.me/api/portraits/women/4.jpg",
  },
  {
    id: Math.floor(Math.random() * 10000),
    name: "Michael Brown",
    email: "michaelbrown@example.com",
    isApproved: true,
    image: "https://randomuser.me/api/portraits/men/5.jpg",
  },
  {
    id: Math.floor(Math.random() * 10000),
    name: "Sarah Wilson",
    email: "sarahwilson@example.com",
    isApproved: false,
    image: "https://randomuser.me/api/portraits/women/6.jpg",
  },
  {
    id: Math.floor(Math.random() * 10000),
    name: "David Miller",
    email: "davidmiller@example.com",
    isApproved: true,
    image: "https://randomuser.me/api/portraits/men/7.jpg",
  },
  {
    id: Math.floor(Math.random() * 10000),
    name: "Sophia Anderson",
    email: "sophiaanderson@example.com",
    isApproved: false,
    image: "https://randomuser.me/api/portraits/women/8.jpg",
  },
  {
    id: Math.floor(Math.random() * 10000),
    name: "James Moore",
    email: "jamesmoore@example.com",
    isApproved: true,
    image: "https://randomuser.me/api/portraits/men/9.jpg",
  },
  {
    id: Math.floor(Math.random() * 10000),
    name: "Olivia Taylor",
    email: "oliviataylor@example.com",
    isApproved: false,
    image: "https://randomuser.me/api/portraits/women/10.jpg",
  },
];

console.log(users);

// Show complete tasks
Complete.addEventListener("click", () => {
  const completedTasks = Task.filter((tsk) => tsk.isComplete === true);
  displayTasks(completedTasks);
});

// Show incomplete tasks
Incomplete.addEventListener("click", () => {
  const incompleteTasks = Task.filter((tsk) => tsk.isComplete === false);
  displayTasks(incompleteTasks);
});

// Show all tasks
FilterAll.addEventListener("click", () => {
  displayTasks(Task);
});

// Add or edit task
todoBtn.addEventListener("click", () => {
  if (todoInput.value.trim() === "") {
    alert("Please Enter Task description");
    return;
  }
  if (EditTaskIndex === null) {
    let newTask = {
      tsk: todoInput.value.trim(),
      isComplete: false,
    };
    Task.push(newTask);
  } else {
    Task = Task.map((tsk, index) =>
      index === EditTaskIndex ? { ...tsk, tsk: todoInput.value.trim() } : tsk
    );
    EditTaskIndex = null;
    todoBtn.innerText = "Add Task";
  }
  todoInput.value = "";
  SaveTask();
  displayTasks(Task);
  UpdateCountTask();
});

// Clear all tasks
clearAllBtn.addEventListener("click", () => {
  if (confirm("Are you sure you want to clear all tasks?")) {
    Task = [];
    SaveTask();
    displayTasks(Task);
    UpdateCountTask();
  }
});

// Function to display tasks
function displayTasks(tasks) {
  allTask.innerHTML = ""; // Clear existing tasks

  tasks.forEach((task, index) => {
    const tasksP = document.createElement("div");
    tasksP.classList.add("list-style");
    getstyle(tasksP, allTask);

    const checkbox = createCheckbox(task, index);
    const p = createTaskDescription(task);
    const button = createDeleteButton(index);
    const editbutton = createEditButton(index);
    const Up = MoveTaskUp(index);
    const Down = MoveTaskDown(index);

    tasksP.appendChild(checkbox);
    tasksP.appendChild(p);
    tasksP.appendChild(button);
    tasksP.appendChild(editbutton);
    tasksP.appendChild(Up);
    tasksP.appendChild(Down);
  });
}

// Display all tasks on page load
displayTasks(Task);
UpdateCountTask();

// Helper functions (same as before)
function createCheckbox(task, index) {
  const checkbox = document.createElement("input");
  checkbox.type = "checkbox";
  checkbox.checked = task.isComplete;
  checkbox.addEventListener("change", () =>
    handleChange(task, index, checkbox)
  );
  return checkbox;
}

function getstyle(div, parentContainer) {
  div.style.display = "flex";
  div.style.flexDirection = "row";
  div.style.alignItems = "center";
  div.style.marginBottom = "5px";
  parentContainer.appendChild(div);
}

function createDeleteButton(index) {
  const dltBtn = document.createElement("button");
  dltBtn.innerText = "Delete";
  dltBtn.addEventListener("click", () => {
    Task = Task.filter((_, idx) => idx !== index);
    SaveTask();
    displayTasks(Task);
    UpdateCountTask();
  });
  return dltBtn;
}

function createEditButton(index) {
  const EdtBtn = document.createElement("button");
  EdtBtn.innerText = "Edit";
  EdtBtn.addEventListener("click", () => {
    todoInput.value = Task[index].tsk;
    EditTaskIndex = index;
    todoBtn.innerText = "Update Task";
  });
  return EdtBtn;
}

function createTaskDescription(task) {
  const p = document.createElement("p");
  p.innerText = task.tsk;
  p.className = task.isComplete ? "completed" : "pending";
  return p;
}

function handleChange(task, index, checkbox) {
  task.isComplete = checkbox.checked;
  const taskDiv = checkbox.parentElement;
  const taskDescription = taskDiv.querySelector("p");
  taskDescription.className = task.isComplete ? "completed" : "pending";
  SaveTask();
  UpdateCountTask();
}

function MoveTaskUp(index) {
  const UpBtn = document.createElement("button");
  UpBtn.innerText = "UP";
  UpBtn.addEventListener("click", () => {
    if (index > 0) {
      const NewTask = [...Task];
      const Temp = NewTask[index];
      NewTask[index] = NewTask[index - 1];
      NewTask[index - 1] = Temp;
      Task = NewTask;
      SaveTask();
      displayTasks(Task);
      UpdateCountTask();
    }
  });
  return UpBtn;
}

function MoveTaskDown(index) {
  const DownBtn = document.createElement("button");
  DownBtn.innerText = "Down";
  DownBtn.addEventListener("click", () => {
    if (index < Task.length - 1) {
      const NewTask = [...Task];
      const Temp = NewTask[index];
      NewTask[index] = NewTask[index + 1];
      NewTask[index + 1] = Temp;
      Task = NewTask;
      SaveTask();
      displayTasks(Task);
      UpdateCountTask();
    }
  });
  return DownBtn;
}

function SaveTask() {
  localStorage.setItem("task", JSON.stringify(Task));
}

function UpdateCountTask() {
  let CompletTask = Task.filter((task) => task.isComplete);
  let Length = Task.length;

  if (Length > 0) {
    CountTask.innerHTML = `${CompletTask.length}/${Length}`;
  } else {
    CountTask.innerHTML = ""; // Clear the count when no tasks are present
  }
}
