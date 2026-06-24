import {onDel} from "./deleteTodos.js";
import {onEdit} from "./editTodos.js"
import { onComplete } from "./taskCompleted.js";
let count = 0;  
export function addTodo(){
  const body = document.querySelector('body');
  const inp = document.querySelector('input');
  const addTask = document.querySelector('#add-btn')
  const warning = document.querySelector('.warn');
  if(inp.value.trim() == ""){
      warning.style.visibility = "visible";
      setTimeout(()=>{
          warning.style.visibility = "hidden";
      }, 2000)
    return;
  }
  const tick = document.createElement('img');
  tick.src = "./images/check-mark.png";
  // tick.classList.add("tick");
  const tickDiv = document.createElement('div');
  tickDiv.setAttribute("class", "tick");
  const todos = document.createElement('div');
  const todoContent = document.createElement('div');
  todoContent.setAttribute("class", "todoContent");
  const todoButtons = document.createElement('div');
  todoButtons.setAttribute("class", "todoBtns");
  const taskCompleted = document.createElement('button');
  taskCompleted.textContent = 'Completed';
  taskCompleted.setAttribute("class", "btn");
  taskCompleted.setAttribute("id", "done-btn");
  todos.setAttribute("class", "todos");
  const todoId = ++count;
  todos.setAttribute('id', todoId)
  const todo = document.createElement('h3');
  const del = document.createElement('button');
  const edit = document.createElement('button');
  edit.textContent = 'Edit';
  del.textContent= 'Delete';
  del.setAttribute("class", "btn");
  edit.setAttribute("class", "btn");
  del.setAttribute("id", "del-btn");
  edit.setAttribute("id", "edit-btn");
  del.addEventListener("click" , () =>{
    onDel(todoId);
  })
  edit.addEventListener("click", () =>{
    onEdit(todoId);
  })
  taskCompleted.addEventListener("click", ()=>{
    onComplete(todoId);
  })
  todo.innerHTML = `${inp.value}`;

  tickDiv.appendChild(tick);
  todoContent.appendChild(todo);
  todoButtons.appendChild(del);
  todoButtons.appendChild(edit);
  todoButtons.appendChild(taskCompleted);
  todos.appendChild(tickDiv);
  todos.appendChild(todoContent)
  todos.appendChild(todoButtons)
  const todosSection = document.querySelector('.todosSection');
  todosSection.appendChild(todos);
  body.appendChild(todosSection);
  inp.value = '';
}