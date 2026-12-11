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

  function editTodo(id) {
    const todo = todoApp.getTodo(id);
    view.openEdit(todo, todoApp.getProjects());
  }

  function editHandler(id, title, description, date, check, projectId) {
    const todo = todoApp.getTodo(id);
    todo.title = title;
    todo.description = description;
    todo.date = new Date(date);
    todo.isImportant = check;

    if (todo.projectId != projectId) {
      todoApp.deleteTodo(todo.id, oldProject);
      todoApp.addTodo(todo, projectId);
    }
    showView(currentKey);
  }

  view.bindDelete(deleteHandler);
  view.bindAdd(addHandler, () =>
    view.renderProjectOptions(todoApp.getProjects()),
  );
  view.bindSelect(onTodoSelect);
  view.bindEdit(editHandler);
  return { showView, deleteHandler, editTodo };
}
