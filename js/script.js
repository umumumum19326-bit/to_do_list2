let task_main = document.getElementById("tASK_MAIN");
let input1 = document.getElementById("input1");
let addListbtn = document.getElementById("addListBtn");
let Total_tasks = document.getElementById("Total_tasks")
let Completed_Tasks = document.getElementById("Completed_tasks")
let Pending_Tasks = document.getElementById("pending_tasks")

let tasks =  [];


function createlist() {
    let input_value = input1.value;
    let task = {
        id: tasks.length + 1,
        title: input_value,
        completed: false
    }
    tasks.push(task)
    console.log(tasks.length)

    // ==========

    // ===============
    let jsonTask = JSON.stringify(tasks)
    localStorage.setItem("tasks", jsonTask)

    //    ================
    renderListItem(task)
    // ========

    input1.value = "";
}

function renderListItem(task) {
    let creat_li = document.createElement("li")
    creat_li.classList.add("creat_li")
    creat_li.innerText = task.title
    task_main.append(creat_li)
}

function refreshRender() {
    // let tasks = localStorage.getItem("tasks");

    tasks = JSON.parse(localStorage.getItem("tasks"));
    // tasks = TaskData;
    tasks.forEach(task => {
        renderListItem(task)
    });

}


refreshRender()

addListbtn.addEventListener("click", createlist)

input1.addEventListener("keydown", (event) => {
    if (event.key == "Enter") {
        createlist()
    }
})