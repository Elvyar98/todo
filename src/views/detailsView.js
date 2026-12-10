export function DetailsView() {
  const detailsContainer = document.getElementById("details");

  function render(todo) {
    detailsContainer.replaceChildren();

    const title = document.createElement("h2");
    const date = document.createElement("p");
    const important = document.createElement("p");
    const description = document.createElement("p");

    title.textContent = todo.title;
    description.textContent = todo.description;
    date.textContent = todo.date.toLocaleDateString();

    important.textContent = "Important: " + (todo.isImportant ? "Yes" : "No");

    detailsContainer.appendChild(title);
    detailsContainer.appendChild(description);
    detailsContainer.appendChild(date);
    detailsContainer.appendChild(important);
  }

  return { render };
}
