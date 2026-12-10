
export const renderTasks = (tasks) => {

    const container = document.querySelector("#taskList");

    // Clear previous tasks
    container.innerHTML = "";

    // Check empty array
    if (tasks.length === 0) {

        container.textContent = "No tasks available.";

        return;

    }


    // Loop through tasks using destructuring
    tasks.forEach(({ id, title, completed }) => {

        // Create task container
        const taskElement = document.createElement("div");

        taskElement.className = "task";


        // Create checkbox
        const checkbox = document.createElement("input");

        checkbox.type = "checkbox";

        checkbox.checked = completed;

        checkbox.className = "task-checkbox";

        checkbox.dataset.id = id;


        // Create task title
        const titleElement = document.createElement("span");

        titleElement.className = "task-title";

        titleElement.textContent = title;


        // Apply completed styling
        if (completed) {

            titleElement.classList.add("task-completed");

        }


        // Create status
        const statusElement = document.createElement("span");

        statusElement.textContent = completed
            ? "Completed"
            : "Pending";

        statusElement.className = completed
            ? "completed"
            : "pending";


        // Create delete button
        const deleteButton = document.createElement("button");

        deleteButton.textContent = "Delete";

        deleteButton.className = "delete-btn";

        deleteButton.dataset.id = id;


        // Append elements
        taskElement.append(
            checkbox,
            titleElement,
            statusElement,
            deleteButton
        );


        // Display task
        container.appendChild(taskElement);

    });

};
