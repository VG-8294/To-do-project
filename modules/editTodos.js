export function onEdit(id){
  const todos = document.getElementById(id);
  const note = todos.querySelector('h3').textContent;
  const dialog = document.createElement('dialog');
  dialog.setAttribute("class", "myDialog");
  const heading = document.createElement("h3");
  heading.textContent = "Edit Task"
  const inp = document.createElement('input');
  inp.classList.add("dialogInp")
  inp.value = note;
  const btn = document.createElement('button');
  btn.innerHTML = "Edit your task";
  btn.setAttribute("class", "btn");
  btn.setAttribute("id", "editFormBtn");
  const cancelBtn = document.createElement('button');
  cancelBtn.textContent = "Cancel";
  cancelBtn.setAttribute("class", "btn");
  cancelBtn.setAttribute("id", "cancel");
  dialog.appendChild(heading);
  dialog.appendChild(inp);
  dialog.appendChild(btn);
  dialog.appendChild(cancelBtn);
  const body = document.querySelector('body');
  body.appendChild(dialog);
  document.querySelector('.myDialog').showModal();
  btn.addEventListener("click", ()=>{
    const userInput = document.querySelector('.dialogInp')
    console.log(userInput);
    document.querySelector('.myDialog').close()
    body.removeChild(dialog);
    todos.querySelector('h3').textContent = userInput.value;
  })
  cancelBtn.addEventListener("click", ()=>{
    document.querySelector('.myDialog').close()
    body.removeChild(dialog);
  })
}