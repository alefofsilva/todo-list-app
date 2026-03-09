const input = document.getElementById("taskInput")
const button = document.getElementById("addTask")
const list = document.getElementById("taskList")

let tasks = JSON.parse(localStorage.getItem("tasks")) || []

function saveTasks(){
localStorage.setItem("tasks", JSON.stringify(tasks))
}

function renderTasks(){
list.innerHTML = ""

tasks.forEach((task, index)=>{

const li = document.createElement("li")

li.textContent = task.text

if(task.completed){
li.classList.add("completed")
}

li.addEventListener("click", function(){
tasks[index].completed = !tasks[index].completed
saveTasks()
renderTasks()
})

const deleteBtn = document.createElement("button")

deleteBtn.textContent = "X"
deleteBtn.classList.add("delete")

deleteBtn.addEventListener("click", function(e){
e.stopPropagation()
tasks.splice(index,1)
saveTasks()
renderTasks()
})

li.appendChild(deleteBtn)

list.appendChild(li)

})

}

button.addEventListener("click", function(){

const taskText = input.value

if(taskText === "") return

tasks.push({
text:taskText,
completed:false
})

saveTasks()

renderTasks()

input.value=""

})

renderTasks()

input.addEventListener("keypress", function(event){

if(event.key === "Enter"){
button.click()
}

})