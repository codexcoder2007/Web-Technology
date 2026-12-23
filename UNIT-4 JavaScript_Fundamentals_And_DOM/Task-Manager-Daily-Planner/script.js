
// ======================================
// TASK MANAGER - DAILY PLANNER
// ======================================


// 1. Selecting HTML Elements

const taskForm = document.getElementById("taskForm");
const taskInput = document.getElementById("taskInput");
const taskTime = document.getElementById("taskTime");

const taskList = document.getElementById("taskList");
const emptyMessage = document.getElementById("emptyMessage");
const errorMessage = document.getElementById("errorMessage");

const totalTasks = document.getElementById("totalTasks");
const completedTasks = document.getElementById("completedTasks");
const pendingTasks = document.getElementById("pendingTasks");

const currentDate = document.getElementById("currentDate");

const filterButtons = document.querySelectorAll(".filter-btn");


// 2. Array to Store Tasks

let tasks = [];

let currentFilter = "all";


// 3. Load Saved Tasks from Local Storage

function loadTasks() {

    const savedTasks = localStorage.getItem("dailyTasks");

    if (savedTasks !== null) {

        try {
            const parsedTasks = JSON.parse(savedTasks);

            if (Array.isArray(parsedTasks)) {
                tasks = parsedTasks;
            }

        } catch (error) {
            console.log("Unable to load saved tasks.");
            tasks = [];
        }
    }

}


// 4. Save Tasks in Local Storage

function saveTasks() {

    localStorage.setItem("dailyTasks", JSON.stringify(tasks));

}


// 5. Display Current Date

function displayDate() {

    const today = new Date();

    const options = {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric"
    };

    currentDate.textContent = today.toLocaleDateString(
        "en-IN",
        options
    );

}


// 6. Add a New Task

function addTask(event) {

    event.preventDefault();

    const taskName = taskInput.value.trim();
    const taskTimeValue = taskTime.value;

    // Validate task name

    if (taskName === "") {

        errorMessage.textContent = "Please enter a task name.";

        return;
    }

    errorMessage.textContent = "";

    // Create a task object

    const newTask = {

        id: Date.now(),

        title: taskName,

        time: taskTimeValue,

        completed: false

    };

    // Add object to the tasks array

    tasks.push(newTask);

    // Save and display tasks

    saveTasks();

    displayTasks();

    updateStatistics();

    // Clear input fields

    taskForm.reset();

    taskInput.focus();

}


// 7. Display Tasks on the Website

function displayTasks() {

    // Clear previous task elements

    taskList.innerHTML = "";

    // Filter tasks according to selected filter

    let filteredTasks = tasks;

    if (currentFilter === "pending") {

        filteredTasks = tasks.filter(function(task) {
            return task.completed === false;
        });

    } else if (currentFilter === "completed") {

        filteredTasks = tasks.filter(function(task) {
            return task.completed === true;
        });

    }

    // Check whether tasks are available

    if (filteredTasks.length === 0) {

        emptyMessage.style.display = "block";

    } else {

        emptyMessage.style.display = "none";

    }

    // Loop through the filtered tasks

    for (let i = 0; i < filteredTasks.length; i++) {

        const task = filteredTasks[i];

        // Create task list element

        const li = document.createElement("li");

        li.classList.add("task-item");

        li.dataset.id = task.id;

        // Add completed class if task is completed

        if (task.completed === true) {

            li.classList.add("completed");

        }

        // Create task information container

        const taskInfo = document.createElement("div");

        taskInfo.classList.add("task-info");

        // Create checkbox

        const checkbox = document.createElement("input");

        checkbox.type = "checkbox";

        checkbox.classList.add("task-checkbox");

        checkbox.checked = task.completed;

        checkbox.setAttribute(
            "aria-label",
            "Mark " + task.title + " as completed"
        );

        // Create task details container

        const taskDetails = document.createElement("div");

        taskDetails.classList.add("task-details");

        // Create task name

        const taskName = document.createElement("p");

        taskName.classList.add("task-name");

        taskName.textContent = task.title;

        // Create task time

        const timeText = document.createElement("p");

        timeText.classList.add("task-time");

        if (task.time !== "") {

            timeText.textContent = "Time: " + task.time;

        } else {

            timeText.textContent = "No time specified";

        }

        // Add details to task container

        taskDetails.appendChild(taskName);

        taskDetails.appendChild(timeText);

        taskInfo.appendChild(checkbox);

        taskInfo.appendChild(taskDetails);

        // Create Delete Button

        const deleteButton = document.createElement("button");

        deleteButton.textContent = "Delete";

        deleteButton.classList.add("delete-btn");

        deleteButton.type = "button";

        deleteButton.setAttribute(
            "aria-label",
            "Delete " + task.title
        );

        // Add all elements to list item

        li.appendChild(taskInfo);

        li.appendChild(deleteButton);

        // Add task to the HTML list

        taskList.appendChild(li);

    }

}


// 8. Mark Task as Completed or Pending

function toggleTask(taskId) {

    for (let i = 0; i < tasks.length; i++) {

        if (tasks[i].id === taskId) {

            tasks[i].completed = !tasks[i].completed;

            break;

        }

    }

    saveTasks();

    displayTasks();

    updateStatistics();

}


// 9. Delete a Task

function deleteTask(taskId) {

    tasks = tasks.filter(function(task) {

        return task.id !== taskId;

    });

    saveTasks();

    displayTasks();

    updateStatistics();

}


// 10. Update Task Statistics

function updateStatistics() {

    let completed = 0;

    let pending = 0;

    // Count completed and pending tasks

    for (let i = 0; i < tasks.length; i++) {

        if (tasks[i].completed === true) {

            completed++;

        } else {

            pending++;

        }

    }

    // Display updated values

    totalTasks.textContent = tasks.length;

    completedTasks.textContent = completed;

    pendingTasks.textContent = pending;

}


// 11. Filter Tasks

function filterTasks(event) {

    const selectedButton = event.target.closest(".filter-btn");

    if (selectedButton === null) {
        return;
    }

    // Store selected filter

    currentFilter = selectedButton.dataset.filter;

    // Remove active class from all buttons

    filterButtons.forEach(function(button) {

        button.classList.remove("active");

    });

    // Add active class to selected button

    selectedButton.classList.add("active");

    // Display filtered tasks

    displayTasks();

}


// 12. Handle Checkbox Changes

taskList.addEventListener("change", function(event) {

    if (event.target.classList.contains("task-checkbox")) {

        const taskItem = event.target.closest(".task-item");

        const taskId = Number(taskItem.dataset.id);

        toggleTask(taskId);

    }

});


// 13. Handle Delete Button Clicks

taskList.addEventListener("click", function(event) {

    if (event.target.classList.contains("delete-btn")) {

        const taskItem = event.target.closest(".task-item");

        const taskId = Number(taskItem.dataset.id);

        deleteTask(taskId);

    }

});


// 14. Add Event Listener to Form

taskForm.addEventListener("submit", addTask);


// 15. Add Event Listener to Filter Buttons

document.querySelector(".filter-buttons").addEventListener(
    "click",
    filterTasks
);


// 16. Initialize the Application

loadTasks();

displayDate();

displayTasks();

updateStatistics();
