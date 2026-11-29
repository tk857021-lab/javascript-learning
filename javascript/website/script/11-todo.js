const todolist = [
  {
    name: "make food",
    dueDate: "29,09,4566",
  },
  {
    name: "do coding",
    dueDate: "30,03,1009",
  },
];

renderTodoList();

function renderTodoList() {
  let todoListHTML = "";

  for (let i = 0; i < todolist.length; i++) {
    const todoObject = todolist[i];
    const { name, dueDate } = todoObject;
    const html = `
  <p>${name} ${dueDate}  <button onclick="todolist.splice(${i}, 1);
  renderTodoList();">DELETE</button></p>
  `;

    todoListHTML += html;
  }

  document.querySelector(".js-todo-show").innerHTML = todoListHTML;
}

function addTodo() {
  const inputElement = document.querySelector(".js-todo-input");
  const name = inputElement.value;

  const dueinputElement = document.querySelector(".js-todo-input-dueDate");
  const dueDate = dueinputElement.value;
  console.log(name);
  todolist.push({
    name,
    dueDate,
  });

  inputElement.value = "";
  dueinputElement.value = "";
  renderTodoList();
}
