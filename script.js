const taskInput = document.getElementById("taskInput");
const taskDate = document.getElementById("taskDate");
const taskTime = document.getElementById("taskTime");
const taskList = document.getElementById("taskList");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

displayTasks();

function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function addTask() {

    const text = taskInput.value.trim();
    const date = taskDate.value;
    const time = taskTime.value;

    if (text === "") {
        alert("Please enter a task.");
        return;
    }

    tasks.push({
        text: text,
        date: date,
        time: time,
        completed: false
    });

    saveTasks();
    displayTasks();

    taskInput.value = "";
    taskDate.value = "";
    taskTime.value = "";
}

function displayTasks() {

    taskList.innerHTML = "";

    tasks.forEach((task, index) => {

        const li = document.createElement("li");
        li.className = "task";

        if (task.completed) {
            li.classList.add("completed");
        }

        li.innerHTML = `
            <div class="task-info">
                <div class="task-text">${task.text}</div>
                <div class="task-date">
                    📅 ${task.date || "No Date"} &nbsp;&nbsp;
                    ⏰ ${task.time || "No Time"}
                </div>
            </div>

            <div class="actions">

                <button class="complete-btn" onclick="toggleComplete(${index})">
                    <i class="fa-solid fa-check"></i>
                </button>

                <button class="edit-btn" onclick="editTask(${index})">
                    <i class="fa-solid fa-pen"></i>
                </button>

                <button class="delete-btn" onclick="deleteTask(${index})">
                    <i class="fa-solid fa-trash"></i>
                </button>

            </div>
        `;

        taskList.appendChild(li);

    });

}

function toggleComplete(index) {

    tasks[index].completed = !tasks[index].completed;

    saveTasks();

    displayTasks();

}

function editTask(index) {

    const newTask = prompt("Edit Task", tasks[index].text);

    if (newTask !== null && newTask.trim() !== "") {

        tasks[index].text = newTask.trim();

        saveTasks();

        displayTasks();

    }

}

function deleteTask(index) {

    if (confirm("Are you sure you want to delete this task?")) {

        tasks.splice(index, 1);

        saveTasks();

        displayTasks();

    }

}