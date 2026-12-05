export function SideBarPresenter(todoApp, view, onSelect, onDelete) {
  function deleteHandler(id) {
    todoApp.deleteProject(id);
    view.render(todoApp.getProjects());
    onDelete(id);
  }

  function addHandler(name) {
    todoApp.addProject(name)
    view.render(todoApp.getProjects());
  }

  const projects = todoApp.getProjects();
  view.render(projects);
  view.bindDelete(deleteHandler);
  view.bindSelect(onSelect);
  view.bindAdd(addHandler);

  return { deleteHandler };
}
