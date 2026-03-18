function addTask(){

let input = document.getElementById("taskInput");
let time = document.getElementById("taskTime");

if(input.value === ""){
alert("Please enter a task");
return;
}

let li = document.createElement("li");

let formattedTime = time.value 
? new Date(time.value).toLocaleString() 
: "No Date";

let taskText = document.createElement("span");
taskText.innerText = input.value + " | 📅 " + formattedTime;

li.appendChild(taskText);

let actions = document.createElement("div");
actions.classList.add("actions");

let completeBtn = document.createElement("button");
completeBtn.innerText = "✔";
completeBtn.onclick = () => {
li.classList.toggle("completed");
};

let editBtn = document.createElement("button");
editBtn.innerText = "Edit";

editBtn.onclick = () => {

let oldTask = taskText.innerText.split(" |")[0];

let inputField = document.createElement("input");
inputField.type = "text";
inputField.value = oldTask;

let timeField = document.createElement("input");
timeField.type = "datetime-local";

li.insertBefore(inputField, taskText);
li.insertBefore(timeField, taskText);

li.removeChild(taskText);

let saveBtn = document.createElement("button");
saveBtn.innerText = "Save";

saveBtn.onclick = () => {

let updatedTask = inputField.value;
let updatedTime = timeField.value 
? new Date(timeField.value).toLocaleString() 
: "No Date";

let newSpan = document.createElement("span");
newSpan.innerText = updatedTask + " | 📅 " + updatedTime;

li.insertBefore(newSpan, inputField);

li.removeChild(inputField);
li.removeChild(timeField);
li.removeChild(saveBtn);

taskText = newSpan;
};

li.appendChild(saveBtn);
};

let deleteBtn = document.createElement("button");
deleteBtn.innerText = "X";

deleteBtn.onclick = () => {
li.remove();
};

actions.appendChild(completeBtn);
actions.appendChild(editBtn);
actions.appendChild(deleteBtn);

li.appendChild(actions);

document.getElementById("taskList").appendChild(li);
input.value = "";
time.value = "";
}