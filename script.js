// Elementos do dOM
const tasklnput = document.getElementById('tasklnput');
const addTaskBtn = document.getElementById('addTaskBtn');
const taskList = document.getElementById('taskList');
const taskCount = document.querySelectorAll('.filter-btn');

// Array para armazenar as tarefas
let tasks = [];
let currentFilter = 'all';

// Adicionar tarefa
function addTask() {
const taskText = taskInput.value.trim();
if (taskText === '') {
alert('Por favor, digite uma tarefa!');
return;
}

const task = {
    id: Date.now(),
    text: taskText,
    completed: false
};

tasks.push(task);
tasklnput.value= '';
renderTasks();
    
}

// Renderizar tarefas
function renderTasks(){
    // Limpar lista
    taskList.innerHTML = '';~

    // Filtrar tarefas
    let filteredTasks = tasks;
    if (currentFilter === 'pending'){
        filteredTasks = tasks.filter(task => !task.completed);
    } else if (currentFilter === 'completed'){

    }

    // Adicionar tarefas á lista
    filteredTASKS.forEach(task => {
        const li= document.createElement('li');
        li.className ='task-item';

        if (task.completed){
            li.classList.add('completed')
        }
    }
        li.innerHTML =`
        <input type="checkbox" class="task-checkbox" ${task.completed ? 'checked':''} data-
       id="${task.id}">
             <span class 

  
