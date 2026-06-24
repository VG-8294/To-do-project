export function onComplete(id){
  const todos = document.getElementById(id);
  const tick = todos.querySelector('.tick');
  tick.style.visibility = "visible";
  // setTimeout(() =>{
  //   const todosParent = todos.parentNode;
  //   todosParent.removeChild(todos);
  // }, 4000)
  
}
