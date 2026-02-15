import { createClient } from 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js/+esm'

const SUPABASE_URL = 'https://dfwdfbenrzehqkpoukye.supabase.co'
const SUPABASE_ANOM_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImRmd2RmYmVucnplaHFrcG91a3llIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzExMzk5MTcsImV4cCI6MjA4NjcxNTkxN30.3iRl4HWAKcKdFlbomKZV66BKhc3-7cVVU_wcPEe3sWU'

const supabaseClient = createClient(SUPABASE_URL, SUPABASE_ANOM_KEY)


const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");

document.addEventListener("DOMContentLoaded", loadTasks);
addBtn.addEventListener("click", addTask);

async function addTask() {
    const taskText = taskInput.value.trim();
    if (taskText === "") return;

    const task = {
        data: taskText,
        iscompleted: false
    }

    // createTaskElement(taskText);
    // saveTask(taskText);
    const { error } = await supabaseClient
        .from('todo')
        .insert(task)


        console.log(error, "===> error")

        if(error) return ("Error aya")

    taskInput.value = "";
    loadTasks()
}

function createTaskElement(task) {
    const li = document.createElement("li");
    li.id = task.id;

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = task.iscompleted;


    const span = document.createElement("span");
    span.textContent = task.data;

    if (task.iscompleted) {
        li.classList.add("completed");
    }

    checkbox.addEventListener("change", async () => {
        li.classList.toggle("completed");

        await supabaseClient
            .from("todo")
            .update({ iscompleted: checkbox.checked })
            .eq("id", task.id);
    });


    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "X";
    deleteBtn.classList.add("delete-btn");

    deleteBtn.addEventListener("click", async () => {
        await supabaseClient
            .from("todo")
            .delete()
            .eq("id", task.id);

        li.remove();
    });

    // ✅ Append sab cheezein
    li.appendChild(checkbox);
    li.appendChild(span);
    li.appendChild(deleteBtn);

    taskList.appendChild(li);
}

function saveTask(task) {
    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
    tasks.push(task);
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

async function loadTasks() {
    // let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

    taskList.innerHTML = ''
       const { data, error } = await supabaseClient
         .from('todo')
         .select()

         let tasks;
         tasks = data || []
    tasks.forEach(task => createTaskElement(task));
}

function updateLocalStorage() {
    const tasks = [];
    document.querySelectorAll("#taskList li").forEach(li => {
        tasks.push(li.querySelector("span").textContent);
    });
    localStorage.setItem("tasks", JSON.stringify(tasks));
}
