tasks = ["task1", "task2", "task3", "task4"];

// show tasks
function showTasks() {
    console.clear();

  tasks.forEach(function (task, index) {
    console.log(index + 1 + "=>" + task);
  });
}
// showTasks();

// Add Task

function addTask() {
    console.clear()
    userTask= prompt("Enter your Task")
    tasks.push(userTask)
    showTasks()
}
// addTask()

// update Task

function updateTask() {
    var selectedTask =+prompt(" Enter Task-Index to update");
    var newTask = prompt(" Enter New Task");
tasks.splice(selectedTask - 1, 1, newTask);
showTasks();

}

// updateTask();

// delete Task

function deleteTask() { 
    var selectedTask = +prompt (" Enter Task-Index to delete");
    tasks.splice(selectedTask - 1, 1);
    showTasks();
}

// deleteTask()

