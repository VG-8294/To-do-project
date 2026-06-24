export function onDel(id){
    const todos = document.getElementById(id);
    console.log(todos);
    const parent = todos.parentNode;
    parent.removeChild(todos);
}