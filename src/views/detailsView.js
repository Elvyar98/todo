export function DetailsView() {
  const detailsContainer = document.getElementById("details");

  function bindEdit(handler) {
    detailsContainer.addEventListener("click", (e) => {
      const button = e.target.closest(".todo-edit");
      if (button) {
        handler(button.dataset.key);
      }
    });
  }

  function render(todo) {
    detailsContainer.replaceChildren();

    const title = document.createElement("h2");
    const date = document.createElement("p");
    const important = document.createElement("p");
    const description = document.createElement("p");
    const editButton = document.createElement("button");

    editButton.classList.add("todo-edit");
    editButton.setAttribute("data-key", todo.id);
    editButton.textContent = "Edit";

    title.textContent = todo.title;
    description.textContent = todo.description;
    date.textContent = todo.date.toLocaleDateString("sv-SE");

    important.textContent = "Important: " + (todo.isImportant ? "Yes" : "No");

    detailsContainer.appendChild(title);
    detailsContainer.appendChild(description);
    detailsContainer.appendChild(date);
    detailsContainer.appendChild(important);
    detailsContainer.appendChild(editButton);
  }

  return { render, bindEdit };
}
