"use strict";

// 1. Add a new task
function addTask(tasks, title) {
    // const newId = Math.max(0, ...tasks.map(task => task.id)) + 1;

    // return [
    //     ...tasks,
    //     {
    //         id: newId,
    //         title: title,
    //         completed: false
    //     }
    // ];
    const newTasks = [];
    for (let i = 0; i < tasks.length; i++) {
        newTasks.push(tasks[i]);
    }
    newTasks.push({
        id: tasks.length + 1,
        title: title,
        completed: false
    });
    return newTasks;
}

// 2. Complete a task
function completeTask(tasks, taskId) {
    // return tasks.map(task =>
    //     task.id === taskId
    //         ? { ...task, completed: true }
    //         : task
    // );

    const newTask = [];
    for (let i = 0; i < tasks.length; i++) {
        if (tasks[i].id === taskId) {
            newTask.push({
                id: tasks[i].id,
                title: tasks[i].title,
                completed: true
            });
        } else {
            newTask.push(tasks[i]);
        }
    }
    return newTask;
}

// 3. Remove a task
function removeTask(tasks, taskId) {
    // return tasks.filter(task => task.id !== taskId);

    const newTask = [];
    for (let i = 0; i < tasks.length; i++) {
        if (tasks[i].id !== taskId) {
            newTask.push(tasks[i]);
        }
    }
    return newTask;
}

// 4. Count incomplete tasks
function countIncompleteTasks(tasks) {
    // return tasks.filter(task => !task.completed);

    let count = 0;
    for (let i = 0; i < tasks.length; i++) {
        if (tasks[i].completed === false) {
            count += 1;
        }
    }
    return count;
}


// Sample checks
const tasks = [
    { id: 1, title: 'Review variables', completed: true },
    { id: 2, title: 'Practice functions', completed: false }
];

const withNewTask = addTask(tasks, 'Build task utilities');

console.log(withNewTask.map(task => task.title));

const completed = completeTask(withNewTask, 2);

console.log(countIncompleteTasks(completed));

console.log(removeTask(completed, 1).map(task => task.id));

console.log(tasks.length);

console.log(countIncompleteTasks(tasks));