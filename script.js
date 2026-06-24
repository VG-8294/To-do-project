import { addTodo } from "./modules/AddTodo.js";


const btn = document.getElementById("add-btn");

btn.addEventListener("click", addTodo);