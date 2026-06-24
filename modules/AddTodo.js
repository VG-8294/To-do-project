import {onDel} from "./deleteTodos.js";
import {onEdit} from "./editTodos.js"
import { onComplete } from "./taskCompleted.js";
let count = 0;  
export function addTodo(){
  const body = document.querySelector('body');
  const inp = document.querySelector('input');
  if(inp.value.trim() == ""){
    const warning = document.createElement('div');
    warning.classList.add("warning");
    warning.textContent = "Enter your task please!";
    body.appendChild(warning);
    setTimeout(() =>{
      const parent = warning.parentNode;
      parent.removeChild(warning);
    }, 4000)
    return;
  }
  const tick = document.createElement('img');
  tick.src = "./images/check-mark.png";
  tick.classList.add("tick");
  const todos = document.createElement('div');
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
  todos.appendChild(todo);
  todos.appendChild(del);
  todos.appendChild(edit);
  todos.appendChild(taskCompleted);
  todos.appendChild(tick); 
  body.appendChild(todos);
  inp.value = '';
}