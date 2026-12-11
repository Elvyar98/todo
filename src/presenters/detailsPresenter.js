export function DetailsPresenter(todoApp, view, onEdit) {
  function showView(id) {
    view.render(todoApp.getTodo(id));
  }

  view.bindEdit(onEdit);

  return { showView };
}
