
import { fetchTasks } from "./api.js";

import { renderTasks } from "./ui.js";

import {
    tasks,
    setTasks,
    addTask,
    deleteTask,
    toggleTaskStatus
} from "./taskmanager.js";


const init = async () => {

    // Select HTML elements
    const status = document.querySelector("#status");

    const taskForm = document.querySelector("#taskForm");

    const taskInput = document.querySelector("#taskInput");

    const taskList = document.querySelector("#taskList");


    // =================================
    // 1. LOAD TASKS FROM API
    // =================================

    try {

        status.textContent = "Loading tasks...";

        const data = await fetchTasks();

        setTasks(data);

        renderTasks(tasks);

        status.textContent = "Tasks loaded successfully!";

    } catch (error) {

        status.textContent =
            "Unable to load tasks. Please try again.";

    }


    // =================================
    // 2. ADD NEW TASK
    // =================================

    taskForm.addEventListener("submit", (event) => {

        event.preventDefault();

        const title = taskInput.value.trim();

        // Validate input
        if (title === "") {

            status.textContent = "Please enter a task!";

            return;

        }

        // Add task
        addTask(title);

        // Update UI
        renderTasks(tasks);

        // Clear input
        taskInput.value = "";

        status.textContent = "Task added successfully!";

    });


    // =================================
    // 3. DELETE TASK
    // =================================

    taskList.addEventListener("click", (event) => {

        if (event.target.classList.contains("delete-btn")) {

            const id = event.target.dataset.id;

            deleteTask(id);

            renderTasks(tasks);

            status.textContent = "Task deleted successfully!";

        }

    });


    // =================================
    // 4. COMPLETE / PENDING TASK
    // =================================

    taskList.addEventListener("change", (event) => {

        if (event.target.classList.contains("task-checkbox")) {

            const id = event.target.dataset.id;

            toggleTaskStatus(id);

            renderTasks(tasks);

            status.textContent =
                "Task status updated successfully!";

        }

    });

};


// =================================
// INITIALIZE APPLICATION
// =================================

document.addEventListener("DOMContentLoaded", init);
