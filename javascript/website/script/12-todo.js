let todolist = JSON.parse(localStorage.getItem("todolist"))||[];

renderTodoList()

document.querySelector(".js-add-button").addEventListener("click", () => {
  addTodo();
});



function renderTodoList() {
  let todoListHTML = "";
  todolist.forEach( (todoObject, index) => {

     const { name, dueDate } = todoObject;
    const html = `
   <div> ${name}</div> <div>${dueDate}</div>  <button  class="delete-todo js-delete-button">DELETE</button>
  `;

    todoListHTML += html;
  });

  document.querySelector(".js-todo-show").innerHTML = todoListHTML;
  
  localStorage.setItem("todolist", JSON.stringify(todolist));

  document.querySelectorAll(".js-delete-button").forEach((button, index) => {
    button.addEventListener("click", () => {
      todolist.splice(index, 1);
      renderTodoList();
    });
  });

};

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
