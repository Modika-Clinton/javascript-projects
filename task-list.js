"use strict";

// 1. Add a new task
function addTask(tasks, title) {
    const newId = Math.max(0, ...tasks.map(task => task.id)) + 1;

    return [
        ...tasks,
        {
            id: newId,
            title: title,
            completed: false
        }
    ];
}

// 2. Complete a task
function completeTask(tasks, taskId) {
    return tasks.map(task =>
        task.id === taskId
            ? { ...task, completed: true }
            : task
    );
}

// 3. Remove a task
function removeTask(tasks, taskId) {
    return tasks.filter(task => task.id !== taskId);
}

// 4. Count incomplete tasks
function countIncompleteTasks(tasks) {
    return tasks.filter(task => !task.completed);
}


// Sample checks
const tasks = [
    { id: 1, title: 'Review variables', completed: true },
    { id: 2, title: 'Practice functions', completed: false }
];

const withNewTask = addTask(tasks, 'Build task utilities');

console.log(withNewTask.map(task => task.title));
alert(withNewTask.map(task => task.title));

const completed = completeTask(withNewTask, 2);

console.log(countIncompleteTasks(completed));
alert(countIncompleteTasks(completed));

console.log(removeTask(completed, 1).map(task => task.id));
alert(removeTask(completed, 1).map(task => task.id));

console.log(tasks.length);
alert(tasks.length);

console.log(countIncompleteTasks(tasks));
alert(countIncompleteTasks(tasks));