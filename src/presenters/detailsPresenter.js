export function DetailsPresenter(todoApp, view) {
  function showView(id) {
    view.render(todoApp.getTodo(id));
  }

  return { showView };
}
