
export let tasks = [];

// Store API tasks
export const setTasks = (newTasks) => {

    tasks = [...newTasks];

};


// Add a new task
export const addTask = (title) => {

    const newTask = {

        id: Date.now(),

        title: title,

        completed: false

    };

    // Spread operator
    tasks = [...tasks, newTask];

    return tasks;

};


// Delete a task
export const deleteTask = (id) => {

    tasks = tasks.filter(
        (task) => task.id !== Number(id)
    );

    return tasks;

};


// Toggle task completion status
export const toggleTaskStatus = (id) => {

    tasks = tasks.map((task) => {

        if (task.id === Number(id)) {

            return {

                ...task,

                completed: !task.completed

            };

        }

        return task;

    });

    return tasks;

};


// Get task details using destructuring
export const getTaskDetails = ({
    id,
    title,
    completed
}) => {

    return `${id}: ${title} - ${completed}`;

};
