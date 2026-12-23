# Task Manager – Daily Planner

## 1. Introduction

The Task Manager – Daily Planner is a simple web-based application developed to manage daily tasks and activities. It helps users organize their daily schedules by adding tasks, marking them as completed, deleting tasks, and filtering tasks according to their completion status.

This project is developed using HTML5, CSS3, and JavaScript. HTML is used to create the structure of the website, CSS is used to design the interface, and JavaScript is used to implement the functionality.

The main purpose of this project is to understand how JavaScript makes a static HTML webpage interactive through arrays, objects, functions, loops, DOM manipulation, and event handling.

## 2. Objectives of the Project

The main objectives of this project are:

1. To create a simple and user-friendly daily task management website.
2. To understand the practical implementation of JavaScript.
3. To learn how arrays and objects are used to store and manage data.
4. To understand functions and loops through real-world examples.
5. To learn DOM manipulation and event handling.
6. To implement task filtering using JavaScript.
7. To understand how browser Local Storage saves data.

## 3. Technologies Used

| Technology | Purpose |
|---|---|
| HTML5 | Creates the structure of the website. |
| CSS3 | Provides styling and layout. |
| JavaScript | Handles the functionality of the application. |
| DOM | Allows JavaScript to interact with HTML elements. |
| Local Storage | Stores tasks in the browser. |
| VS Code | Used for writing and editing code. |
| Web Browser | Used to execute the project. |

## 4. Project Folder Structure

The project contains three main files and one documentation file.

```text
Task-Manager-Daily-Planner/
│
├── index.html
├── style.css
├── script.js
├── .gitignore
└── README.md
```

- **index.html:** Contains the structure and elements of the website.
- **style.css:** Contains the design and styling properties.
- **script.js:** Contains the JavaScript logic.
- **.gitignore:** Specifies files and folders that Git should ignore.
- **README.md:** Contains the project documentation.

---

# 5. HTML Code Explanation (index.html)

HTML stands for HyperText Markup Language. It is used to create the basic structure of a webpage.

In this project, HTML creates the heading, date section, task input form, statistics section, filter buttons, task list, and footer.

### 5.1 HTML Document Declaration

```html
<!DOCTYPE html>
<html lang="en">
```

- `<!DOCTYPE html>` declares that the document uses HTML5.
- `<html>` is the root element of the webpage.
- `lang="en"` specifies that the page language is English.

### 5.2 Head Section

```html
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Task Manager - Daily Planner</title>
    <link rel="stylesheet" href="style.css">
    <script src="script.js" defer></script>
</head>
```

The head section contains information about the webpage.

- `charset="UTF-8"` supports different characters and symbols.
- `viewport` makes the webpage responsive on different screen sizes.
- `<title>` defines the browser tab title.
- `<link>` connects the external CSS file.
- `<script>` connects the external JavaScript file.
- `defer` makes the browser execute the JavaScript after the HTML has been parsed.

### 5.3 Header Section

```html
<header>
    <h1>My Daily Planner</h1>
    <p>Organize your day, one task at a time.</p>
</header>
```

The header displays the main title and a short description.

- `<header>` defines the introductory section.
- `<h1>` represents the main heading.
- `<p>` represents a paragraph.

### 5.4 Date Section

```html
<section class="date-section">
    <h2 id="currentDate"></h2>
    <p>Plan your day and stay productive!</p>
</section>
```

This section displays the current date.

The `id="currentDate"` attribute allows JavaScript to select this element and insert the current date dynamically.

### 5.5 Task Input Form

```html
<form id="taskForm">
    <input type="text" id="taskInput"
    placeholder="Enter your task..." required>

    <input type="time" id="taskTime">

    <button type="submit">+ Add Task</button>
</form>
```

The form is used to accept task details from the user.

- `type="text"` accepts the task name.
- `type="time"` allows the user to select a time.
- `placeholder` displays temporary guidance inside the input.
- `required` prevents submission when the task name is empty.
- `type="submit"` submits the form.

The JavaScript program handles the form submission and adds the task to the task array.

### 5.6 Statistics Section

```html
<section class="statistics">
    <div class="stat-box">
        <h3 id="totalTasks">0</h3>
        <p>Total Tasks</p>
    </div>

    <div class="stat-box">
        <h3 id="completedTasks">0</h3>
        <p>Completed</p>
    </div>

    <div class="stat-box">
        <h3 id="pendingTasks">0</h3>
        <p>Pending</p>
    </div>
</section>
```

This section displays three statistics:

1. Total number of tasks.
2. Number of completed tasks.
3. Number of pending tasks.

The IDs allow JavaScript to update these values whenever the task list changes.

### 5.7 Filter Buttons

```html
<button class="filter-btn active" data-filter="all">
    All
</button>

<button class="filter-btn" data-filter="pending">
    Pending
</button>

<button class="filter-btn" data-filter="completed">
    Completed
</button>
```

These buttons allow users to filter their tasks.

- `data-filter="all"` displays all tasks.
- `data-filter="pending"` displays pending tasks.
- `data-filter="completed"` displays completed tasks.
- `active` identifies the currently selected filter.

The `data-filter` attribute is a custom HTML data attribute used by JavaScript.

### 5.8 Task List

```html
<ul id="taskList" class="task-list"></ul>
```

The unordered list is initially empty.

JavaScript dynamically creates `<li>` elements and inserts task information into this list.

### 5.9 Footer Section

```html
<footer>
    <p>Daily Planner | Made with HTML, CSS and JavaScript</p>
</footer>
```

The footer displays a short message at the bottom of the webpage.

---

# 6. CSS Code Explanation (style.css)

CSS stands for Cascading Style Sheets. It is used to control the appearance and layout of HTML elements.

In this project, CSS provides colors, spacing, borders, button designs, responsive layouts, and visual effects.

### 6.1 Universal Selector

```css
* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}
```

The universal selector `*` applies styling to all HTML elements.

- `margin: 0` removes default outer spacing.
- `padding: 0` removes default inner spacing.
- `box-sizing: border-box` includes padding and borders within the specified element width and height.

### 6.2 Body Styling

```css
body {
    font-family: Arial, sans-serif;
    background-color: #f1f5f9;
    color: #1e293b;
    min-height: 100vh;
    padding: 30px 15px;
}
```

This section controls the overall webpage appearance.

- `font-family` sets the text style.
- `background-color` sets the background color.
- `color` defines the default text color.
- `min-height: 100vh` makes the body at least as tall as the browser window.
- `padding` adds space around the content.

### 6.3 Container Styling

```css
.container {
    max-width: 850px;
    margin: auto;
    background-color: white;
    padding: 30px;
    border-radius: 15px;
}
```

The container holds the complete planner interface.

- `max-width` limits its maximum width.
- `margin: auto` centers the container horizontally.
- `background-color` gives it a white background.
- `border-radius` creates rounded corners.

### 6.4 Flexbox Layout

```css
.statistics {
    display: flex;
    gap: 15px;
    margin-bottom: 30px;
}
```

Flexbox is used to arrange the statistics boxes horizontally.

- `display: flex` activates the Flexbox layout.
- `gap` creates space between the boxes.
- `margin-bottom` creates space below the section.

The `flex: 1` property allows each statistics box to share the available space.

### 6.5 Button Styling

```css
.filter-btn {
    background-color: #e2e8f0;
    color: #334155;
    border: none;
    padding: 9px 14px;
    border-radius: 6px;
    cursor: pointer;
}
```

This styles the filter buttons.

- `background-color` defines the button background.
- `color` defines the text color.
- `border: none` removes the default border.
- `cursor: pointer` displays a pointer when hovering over the button.

The `:hover` pseudo-class changes the button appearance when the mouse moves over it.

### 6.6 Completed Task Styling

```css
.task-item.completed .task-name {
    text-decoration: line-through;
    color: #94a3b8;
}
```

When a task is completed, JavaScript adds the `completed` class to its list item.

CSS then applies a line through the task name and changes its text color.

This visually distinguishes completed tasks from pending tasks.

### 6.7 Responsive Design

```css
@media (max-width: 600px) {
    .container {
        padding: 20px 15px;
    }

    .statistics {
        gap: 8px;
    }
}
```

A media query is used to adjust the webpage for smaller screens.

When the screen width is 600 pixels or less, the CSS changes the spacing and layout to improve mobile usability.

---

# 7. JavaScript Code Explanation (script.js)

JavaScript is a programming language used to make webpages interactive and dynamic.

In this project, JavaScript is responsible for adding tasks, deleting tasks, completing tasks, filtering tasks, updating statistics, and saving task information.

## 7.1 Selecting HTML Elements

```javascript
const taskForm = document.getElementById("taskForm");
const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");
```

The `document.getElementById()` method selects an HTML element using its ID.

Here:

- `taskForm` selects the task form.
- `taskInput` selects the task input field.
- `taskList` selects the unordered list.

The selected elements are stored in JavaScript variables so that they can be used later.

This is an example of DOM selection.

## 7.2 Creating an Array

```javascript
let tasks = [];
```

An array is a collection of multiple values stored in a single variable.

Here, the `tasks` array stores all the tasks entered by the user.

Initially, the array is empty.

When a new task is added, its object is inserted into this array using the `push()` method.

## 7.3 Current Filter Variable

```javascript
let currentFilter = "all";
```

This variable stores the currently selected filter.

It can have three values:

- `"all"` – Displays all tasks.
- `"pending"` – Displays incomplete tasks.
- `"completed"` – Displays completed tasks.

The value changes when the user selects a different filter button.

## 7.4 Loading Tasks from Local Storage

```javascript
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
```

This function retrieves previously saved tasks from browser Local Storage.

**Important methods:**

- `localStorage.getItem()` retrieves saved information.
- `JSON.parse()` converts JSON text into a JavaScript value.
- `Array.isArray()` checks whether the retrieved value is an array.
- `try...catch` handles errors if the stored data cannot be parsed.

This function allows the application to restore tasks after a browser refresh.

## 7.5 Saving Tasks in Local Storage

```javascript
function saveTasks() {

    localStorage.setItem("dailyTasks", JSON.stringify(tasks));

}
```

This function saves the current task array in browser Local Storage.

- `JSON.stringify()` converts the JavaScript array into JSON text.
- `localStorage.setItem()` stores that text under the key `"dailyTasks"`.

Local Storage stores data as strings, which is why `JSON.stringify()` is required.

## 7.6 Displaying the Current Date

```javascript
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
```

This function displays the current date.

- `new Date()` creates a Date object containing the current date and time.
- `toLocaleDateString()` converts the date into a readable format.
- `textContent` inserts the formatted date into the HTML element.

This demonstrates the use of JavaScript's built-in Date object.

## 7.7 Adding a New Task

```javascript
function addTask(event) {

    event.preventDefault();

    const taskName = taskInput.value.trim();
    const taskTimeValue = taskTime.value;

    if (taskName === "") {
        errorMessage.textContent = "Please enter a task name.";
        return;
    }

    errorMessage.textContent = "";

    const newTask = {
        id: Date.now(),
        title: taskName,
        time: taskTimeValue,
        completed: false
    };

    tasks.push(newTask);

    saveTasks();
    displayTasks();
    updateStatistics();

    taskForm.reset();
    taskInput.focus();
}
```

This is one of the most important functions in the project.

It adds a new task to the task array.

**Step-by-step explanation:**

1. `event.preventDefault()` prevents the form from reloading the webpage.
2. `taskInput.value` retrieves the entered task name.
3. `trim()` removes unnecessary spaces from the beginning and end.
4. The `if` condition checks whether the task name is empty.
5. A new task object is created.
6. `tasks.push(newTask)` adds the object to the array.
7. `saveTasks()` saves the updated array.
8. `displayTasks()` refreshes the task list.
9. `updateStatistics()` updates the task counters.
10. `taskForm.reset()` clears the input fields.

### Understanding the Task Object

```javascript
const newTask = {
    id: Date.now(),
    title: "Complete Assignment",
    time: "18:30",
    completed: false
};
```

An object stores related information in key-value pairs.

In this example:

| Property | Meaning | Data type |
|---|---|---|
| id | Unique task identifier | Number |
| title | Task name | String |
| time | Task time | String |
| completed | Task completion status | Boolean |

Each task is represented by an object.

Multiple task objects are stored inside the `tasks` array. This is known as an array of objects.

## 7.8 Displaying Tasks Using DOM Manipulation

```javascript
function displayTasks() {

    taskList.innerHTML = "";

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

    if (filteredTasks.length === 0) {
        emptyMessage.style.display = "block";
    } else {
        emptyMessage.style.display = "none";
    }

    for (let i = 0; i < filteredTasks.length; i++) {

        const task = filteredTasks[i];

        const li = document.createElement("li");

        li.classList.add("task-item");

        li.dataset.id = task.id;

        if (task.completed === true) {
            li.classList.add("completed");
        }

        // Other task elements are created and appended here.
    }
}
```

This function displays the tasks on the webpage.

**Important concepts used:**

- `innerHTML = ""` clears the previous task list.
- `filter()` selects tasks based on their completion status.
- `length` checks the number of filtered tasks.
- `document.createElement()` creates new HTML elements.
- `classList.add()` adds CSS classes.
- `dataset.id` stores the task ID as a data attribute.
- `appendChild()` inserts newly created elements into another element.

The complete function also creates the checkbox, task name, time information, and delete button before inserting each task into the list.

### Why is DOM Manipulation Required?

The task list is initially empty in HTML.

When a user adds a task, JavaScript creates the required HTML elements dynamically and displays them without manually changing the HTML file.

This makes the webpage interactive.

## 7.9 Marking Tasks as Completed or Pending

```javascript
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
```

This function changes the completion status of a task.

**Working:**

1. The `for` loop searches through the tasks array.
2. The `if` condition checks whether the task ID matches.
3. The `!` operator reverses the Boolean value.
4. If the value was `false`, it becomes `true`.
5. If the value was `true`, it becomes `false`.
6. The updated task information is saved and displayed.

The `break` statement stops the loop once the required task is found.

## 7.10 Deleting a Task

```javascript
function deleteTask(taskId) {

    tasks = tasks.filter(function(task) {

        return task.id !== taskId;

    });

    saveTasks();
    displayTasks();
    updateStatistics();
}
```

This function removes a selected task from the array.

The `filter()` method creates a new array containing only those tasks whose IDs do not match the selected task ID.

The deleted task is therefore removed from the array.

After deletion, the updated data is saved and displayed.

## 7.11 Updating Task Statistics

```javascript
function updateStatistics() {

    let completed = 0;
    let pending = 0;

    for (let i = 0; i < tasks.length; i++) {

        if (tasks[i].completed === true) {
            completed++;
        } else {
            pending++;
        }
    }

    totalTasks.textContent = tasks.length;
    completedTasks.textContent = completed;
    pendingTasks.textContent = pending;
}
```

This function calculates the total number of tasks, completed tasks, and pending tasks.

**Working:**

1. Two variables are initialized with zero.
2. A `for` loop checks every task.
3. The `if...else` statement checks its completion status.
4. The completed counter increases when the task is completed.
5. The pending counter increases otherwise.
6. The final values are displayed using `textContent`.

The total number of tasks is calculated using the array's `length` property.

## 7.12 Filtering Tasks

```javascript
function filterTasks(event) {

    const selectedButton = event.target.closest(".filter-btn");

    if (selectedButton === null) {
        return;
    }

    currentFilter = selectedButton.dataset.filter;

    filterButtons.forEach(function(button) {
        button.classList.remove("active");
    });

    selectedButton.classList.add("active");

    displayTasks();
}
```

This function allows users to view tasks according to their status.

It uses the `data-filter` attribute of the selected button.

The `forEach()` method executes a function for every filter button.

The `classList.remove()` method removes the active class from all buttons, while `classList.add()` applies it to the selected button.

Finally, `displayTasks()` updates the visible task list.

## 7.13 Event Handling

JavaScript events allow the webpage to respond to user actions.

### A. Form Submit Event

```javascript
taskForm.addEventListener("submit", addTask);
```

When the user submits the form, the `addTask()` function is executed.

### B. Checkbox Change Event

```javascript
taskList.addEventListener("change", function(event) {

    if (event.target.classList.contains("task-checkbox")) {

        const taskItem = event.target.closest(".task-item");

        const taskId = Number(taskItem.dataset.id);

        toggleTask(taskId);
    }

});
```

When the checkbox state changes, the event handler identifies the related task and calls `toggleTask()`.

### C. Delete Button Click Event

```javascript
taskList.addEventListener("click", function(event) {

    if (event.target.classList.contains("delete-btn")) {

        const taskItem = event.target.closest(".task-item");

        const taskId = Number(taskItem.dataset.id);

        deleteTask(taskId);
    }

});
```

When a delete button is clicked, the related task ID is identified and passed to `deleteTask()`.

### D. Filter Button Click Event

```javascript
document.querySelector(".filter-buttons").addEventListener(
    "click",
    filterTasks
);
```

This event listener handles clicks on the filter buttons.

### Understanding Event Delegation

In this project, the checkbox and delete button event listeners are attached to the parent task list instead of being attached separately to every task.

This technique is called **event delegation**.

It works because events bubble from child elements to their parent elements.

It is useful when HTML elements are created dynamically using JavaScript.

## 7.14 Initializing the Application

```javascript
loadTasks();

displayDate();

displayTasks();

updateStatistics();
```

These statements execute when the JavaScript file runs.

They perform the following operations:

1. Retrieve saved tasks from Local Storage.
2. Display the current date.
3. Display the available tasks.
4. Update the statistics.

The `defer` attribute in the HTML script tag ensures that the HTML document is parsed before the script executes.

---

# 8. Important JavaScript Concepts Used

The project demonstrates the following concepts from JavaScript.

| Concept | Example from project | Purpose |
|---|---|---|
| Variables | `let tasks = []` | Stores information. |
| Data types | String, Number, Boolean | Represents different types of data. |
| Objects | `newTask` | Stores task properties. |
| Arrays | `tasks` | Stores multiple task objects. |
| Functions | `addTask()` | Performs specific operations. |
| Loops | `for` loop | Repeats operations. |
| Conditions | `if...else` | Makes decisions. |
| Array methods | `push()`, `filter()`, `forEach()` | Manages array data. |
| DOM | `getElementById()` | Selects HTML elements. |
| DOM manipulation | `createElement()`, `appendChild()` | Creates and inserts elements. |
| Events | `addEventListener()` | Responds to user actions. |
| Objects | `Date` object | Works with current date. |
| Local Storage | `getItem()`, `setItem()` | Saves information in the browser. |
| JSON | `stringify()`, `parse()` | Converts between JavaScript values and JSON text. |

# 9. Working Flow of the Project

The project follows these steps:

1. The user opens the Daily Planner website.
2. JavaScript loads previously saved tasks from Local Storage.
3. The current date and task statistics are displayed.
4. The user enters a task name and selects a time.
5. After clicking the Add Task button, JavaScript creates a task object.
6. The object is added to the tasks array.
7. The updated array is saved in Local Storage.
8. The task list and statistics are refreshed.
9. The user can mark a task as completed or pending.
10. The user can delete a task.
11. The user can filter tasks using All, Pending, and Completed buttons.

# 10. Sample Output

Suppose the user adds the following tasks:

| Task Name | Time | Status |
|---|---|---|
| Complete Python Assignment | 06:30 PM | Pending |
| Study JavaScript | 08:00 PM | Completed |
| Revise Mathematics | 09:00 PM | Pending |

The statistics will display:

- Total Tasks: 3
- Completed: 1
- Pending: 2

When the user selects the Completed filter, only the JavaScript task will be displayed.

When the user selects the Pending filter, the Python and Mathematics tasks will be displayed.

# 11. Advantages of the Project

1. Simple and easy-to-use interface.
2. Helps organize daily activities.
3. Provides task completion tracking.
4. Supports filtering of tasks.
5. Automatically updates task statistics.
6. Saves tasks using browser Local Storage.
7. Works without an internet connection after the files are loaded.
8. Demonstrates practical JavaScript concepts.

# 12. Limitations

1. Tasks are stored only in the browser's Local Storage.
2. There is no user login or registration system.
3. Tasks cannot automatically synchronize across different devices.
4. The application does not have a backend database.
5. Tasks do not have notifications or reminders.

# 13. Future Scope

The project can be improved in the future by adding:

1. Task priority levels such as High, Medium, and Low.
2. Due dates and deadlines.
3. Search functionality.
4. Task categories.
5. Dark mode.
6. User authentication.
7. Cloud-based database storage.
8. Notifications and reminders.

# 14. Conclusion

The Task Manager – Daily Planner is a beginner-level web development project that demonstrates the practical use of HTML, CSS, and JavaScript.

Through this project, I learned how to create a webpage structure, apply CSS styling, store information using arrays and objects, write reusable functions, use loops and conditional statements, manipulate HTML elements through the DOM, and handle user events.

I also understood how browser Local Storage can be used to save data even after refreshing the webpage.

Overall, this project helped me understand the basic concepts of JavaScript and how they are used to develop interactive websites.

---

## 15. References

1. Web Technology – Unit IV Notes: JavaScript.
2. JavaScript concepts: Arrays, Objects, Functions, Loops, DOM and Events.
3. MDN Web Docs – JavaScript Guide: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide
4. MDN Web Docs – Document Object Model: https://developer.mozilla.org/en-US/docs/Web/API/Document_Object_Model
5. MDN Web Docs – Web Storage API: https://developer.mozilla.org/en-US/docs/Web/API/Web_Storage_API

**Project:** Task Manager – Daily Planner  
**Course:** B.Tech Computer Science and Engineering (AI & ML)  
**Semester:** First Semester  
**Technology:** HTML5, CSS3 and JavaScript