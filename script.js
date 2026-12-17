
let tasks = [];

let currentFilter = "all";


const taskInput = document.getElementById("taskInput");
const addTaskBtn = document.getElementById("addTaskBtn");
const taskList = document.getElementById("taskList");

const filterAll = document.getElementById("filterAll");
const filterCompleted = document.getElementById("filterCompleted");
const filterUncompleted = document.getElementById("filterUncompleted");


// Загружаем задачи из localStorage

let savedTasks = localStorage.getItem("tasks");

if (savedTasks) {
    tasks = JSON.parse(savedTasks);
}


// Сохраняем задачи

function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}


// Добавляем задачу

function addTask() {

    let text = taskInput.value.trim();

    if (text === "") {
        return;
    }

    let task = {
        text: text,
        completed: false
    };

    tasks.push(task);

    taskInput.value = "";

    saveTasks();
    showTasks();
}


// Показываем задачи

function showTasks() {

    taskList.innerHTML = "";

    for (let i = 0; i < tasks.length; i++) {

        let task = tasks[i];

        if (currentFilter === "completed" && !task.completed) {
            continue;
        }

        if (currentFilter === "uncompleted" && task.completed) {
            continue;
        }

        let li = document.createElement("li");

        let span = document.createElement("span");

        span.textContent = task.text;


        // Отмечаем выполненную задачу

        if (task.completed) {
            li.classList.add("completed");
        }


        span.addEventListener("click", function() {

            task.completed = !task.completed;

            saveTasks();
            showTasks();

        });


        // Создаём кнопку удаления

        let deleteBtn = document.createElement("button");

        deleteBtn.textContent = "Удалить";

        deleteBtn.addEventListener("click", function() {

            tasks.splice(i, 1);

            saveTasks();
            showTasks();

        });


        li.appendChild(span);
        li.appendChild(deleteBtn);

        taskList.appendChild(li);

    }

}


// Кнопка добавления

addTaskBtn.addEventListener("click", addTask);


// Фильтр "Все"

filterAll.addEventListener("click", function() {

    currentFilter = "all";

    setActiveButton(filterAll);
    showTasks();

});


// Фильтр "Выполненные"

filterCompleted.addEventListener("click", function() {

    currentFilter = "completed";

    setActiveButton(filterCompleted);
    showTasks();

});


// Фильтр "Невыполненные"

filterUncompleted.addEventListener("click", function() {

    currentFilter = "uncompleted";

    setActiveButton(filterUncompleted);
    showTasks();

});


// Меняем активную кнопку фильтра

function setActiveButton(button) {

    filterAll.classList.remove("active");
    filterCompleted.classList.remove("active");
    filterUncompleted.classList.remove("active");

    button.classList.add("active");

}


// Показываем сохранённые задачи при открытии страницы

showTasks();
