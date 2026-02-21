const taskInput = document.getElementById("taskInput");
const taskDate = document.getElementById("taskDate");
const taskList = document.getElementById("taskList");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function saveTasks(){
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function renderTasks(){
  taskList.innerHTML = "";
  tasks.forEach((task,index)=>{
    const li = document.createElement("li");

    const taskInfo = document.createElement("div");
    taskInfo.classList.add("task-info");

    const title = document.createElement("span");
    title.textContent = task.text;
    if(task.completed) title.classList.add("completed");

    const date = document.createElement("span");
    date.classList.add("task-date");
    date.textContent = task.date ? task.date : "";

    taskInfo.appendChild(title);
    taskInfo.appendChild(date);

   const actions = document.createElement("div");
actions.classList.add("actions");

    const completeBtn = document.createElement("button");
    completeBtn.textContent = "✔";
    completeBtn.onclick = ()=>{
      tasks[index].completed = !tasks[index].completed;
      saveTasks();
      renderTasks();
    };

    const editBtn = document.createElement("button");
    editBtn.textContent = "✏";
    editBtn.onclick = ()=>{
      const newText = prompt("Edit task:", task.text);
      if(newText){
        tasks[index].text = newText;
        saveTasks();
        renderTasks();
      }
    };

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "❌";
    deleteBtn.onclick = ()=>{
      tasks.splice(index,1);
      saveTasks();
      renderTasks();
    };

    actions.appendChild(completeBtn);
    actions.appendChild(editBtn);
    actions.appendChild(deleteBtn);

    li.appendChild(taskInfo);
    li.appendChild(actions);
    taskList.appendChild(li);
  });
}

function addTask(){
  if(taskInput.value.trim() === "") return;

  tasks.push({
    text: taskInput.value,
    date: taskDate.value,
    completed: false
  });

  taskInput.value = "";
  taskDate.value = "";

  saveTasks();
  renderTasks();
}

renderTasks();