let todolist = JSON.parse(localStorage.getItem("todolist"))||[];

renderTodoList();

function renderTodoList() {
  let todoListHTML = "";

  for (let i = 0; i < todolist.length; i++) {
    const todoObject = todolist[i];
    const { name, dueDate } = todoObject;
    const html = `
   <div> ${name}</div> <div>${dueDate}</div>  <button onclick="todolist.splice(${i}, 1);
  renderTodoList();" class="delete-todo">DELETE</button>
  `;

    todoListHTML += html;
  }

  document.querySelector(".js-todo-show").innerHTML = todoListHTML;
  
  localStorage.setItem("todolist", JSON.stringify(todolist));
}

function addTodo() {
  const inputElement = document.querySelector(".js-todo-input");
  const name = inputElement.value;

  const dueinputElement = document.querySelector(".js-todo-input-dueDate");
  const dueDate = dueinputElement.value;
 
  todolist.push({
    name,
    dueDate,
  });

  inputElement.value = "";
  dueinputElement.value = "";
  renderTodoList();
  localStorage.setItem("todolist", JSON.stringify(todolist));
}
