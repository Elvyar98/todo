import { Todo } from "../models/todoModel.js";

export function MainPresenter(todoApp, view, onTodoSelect) {
  let currentKey = "all";
  function showView(key) {
    let todos;
    currentKey = key;

    if (key === "all") todos = todoApp.getAll();
    else if (key === "today") todos = todoApp.getToday();
    else if (key === "important") todos = todoApp.getImportant();
    else if (key === "overdue") todos = todoApp.getOverdue();
    else todos = todoApp.getProject(key).todos;

    view.render(todos);
  }

  function deleteHandler(todoID, projectID) {
    todoApp.deleteTodo(todoID, projectID);
    showView(currentKey);
  }

  function addHandler(title, description, date, check, projectId) {
    const todo = new Todo(title, description, date);
    todo.isImportant = check;
    todoApp.addTodo(todo, projectId);
    showView(currentKey);
  }

  view.bindDelete(deleteHandler);
  view.bindAdd(addHandler, () =>
    view.renderProjectOptions(todoApp.getProjects()),
  );
  view.bindSelect(onTodoSelect);
  return { showView, deleteHandler };
}
