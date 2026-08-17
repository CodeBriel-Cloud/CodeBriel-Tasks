/* =========================================
   CODEBRIEL TASKS
   JavaScript Application Logic
   ========================================= */


/* ---------- GET HTML ELEMENTS ---------- */

const taskForm = document.getElementById("task-form");

const taskInput = document.getElementById("task-input");

const taskList = document.getElementById("task-list");

const emptyState = document.getElementById("empty-state");

const totalTasks = document.getElementById("total-tasks");

const completedTasks = document.getElementById("completed-tasks");

const pendingTasks = document.getElementById("pending-tasks");

const clearCompletedButton =
    document.getElementById("clear-completed");


/* ---------- LOAD SAVED TASKS ---------- */

let tasks =
    JSON.parse(localStorage.getItem("codebrielTasks")) || [];


/* ---------- DISPLAY TASKS ---------- */

function displayTasks() {

    taskList.innerHTML = "";


    if (tasks.length === 0) {

        emptyState.style.display = "block";

    } else {

        emptyState.style.display = "none";

    }


    tasks.forEach(task => {

        const taskItem =
            document.createElement("div");

        taskItem.classList.add("task-item");


        if (task.completed) {

            taskItem.classList.add("completed");

        }


        /* Checkbox */

        const checkbox =
            document.createElement("input");

        checkbox.type = "checkbox";

        checkbox.classList.add("task-checkbox");

        checkbox.checked = task.completed;


        checkbox.addEventListener(
            "change",
            () => toggleTask(task.id)
        );


        /* Task text */

        const taskText =
            document.createElement("span");

        taskText.classList.add("task-text");

        taskText.textContent = task.text;


        /* Delete button */

        const deleteButton =
            document.createElement("button");

        deleteButton.classList.add("delete-btn");

        deleteButton.innerHTML = "✕";

        deleteButton.setAttribute(
            "aria-label",
            "Delete task"
        );


        deleteButton.addEventListener(
            "click",
            () => deleteTask(task.id)
        );


        /* Add elements to task */

        taskItem.appendChild(checkbox);

        taskItem.appendChild(taskText);

        taskItem.appendChild(deleteButton);


        /* Add task to page */

        taskList.appendChild(taskItem);

    });


    updateStatistics();

}


/* ---------- ADD TASK ---------- */

taskForm.addEventListener(
    "submit",
    addTask
);


function addTask(event) {

    event.preventDefault();


    const taskText =
        taskInput.value.trim();


    if (taskText === "") {

        return;

    }


    const newTask = {

        id: Date.now(),

        text: taskText,

        completed: false

    };


    tasks.push(newTask);


    saveTasks();

    displayTasks();


    taskInput.value = "";

    taskInput.focus();

}


/* ---------- TOGGLE TASK ---------- */

function toggleTask(taskId) {

    tasks = tasks.map(task => {

        if (task.id === taskId) {

            return {
                ...task,
                completed: !task.completed
            };

        }

        return task;

    });


    saveTasks();

    displayTasks();

}


/* ---------- DELETE TASK ---------- */

function deleteTask(taskId) {

    tasks =
        tasks.filter(task => task.id !== taskId);


    saveTasks();

    displayTasks();

}


/* ---------- CLEAR COMPLETED ---------- */

clearCompletedButton.addEventListener(
    "click",
    clearCompletedTasks
);


function clearCompletedTasks() {

    tasks =
        tasks.filter(task => !task.completed);


    saveTasks();

    displayTasks();

}


/* ---------- UPDATE STATISTICS ---------- */

function updateStatistics() {

    const total =
        tasks.length;


    const completed =
        tasks.filter(
            task => task.completed
        ).length;


    const pending =
        total - completed;


    totalTasks.textContent = total;

    completedTasks.textContent = completed;

    pendingTasks.textContent = pending;

}


/* ---------- SAVE TO LOCAL STORAGE ---------- */

function saveTasks() {

    localStorage.setItem(
        "codebrielTasks",
        JSON.stringify(tasks)
    );

}


/* ---------- INITIAL DISPLAY ---------- */

displayTasks();