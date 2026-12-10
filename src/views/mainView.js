export function MainView() {
  const todoContainer = document.getElementById("card-container");

  function bindDelete(handler) {
    todoContainer.addEventListener("click", (e) => {
      const button = e.target.closest(".todo-delete");
      if (button) {
        handler(button.dataset.key, button.dataset.project);
      }
    });
  }

  function bindAdd(handler, onOpen) {
    const button = document.getElementById("add-todo");
    const dialog = document.getElementById("todo-dialog");
    const form = document.getElementById("todo-form");
    const btn = document.getElementById("cancel-todo");

    btn.addEventListener("click", (e) => {
      form.reset();
      dialog.close();
    });

    button.addEventListener("click", (e) => {
      onOpen();
      dialog.showModal();
    });

    form.addEventListener("submit", (e) => {
      const title = form.elements.title.value;
      const titleTrimed = title.trim();
      if (!titleTrimed) {
        e.preventDefault();
        return;
      }

      const description = form.elements.description.value;

      const date = form.elements.date.value;

      const check = form.elements.important.checked;

      const projectId = form.elements.project.value;
      handler(titleTrimed, description, date, check, projectId);

      form.reset();
    });
  }

  function renderProjectOptions(projects) {
    const select = document.getElementById("todo-project");
    select.replaceChildren();

    const noValue = document.createElement("option");
    noValue.textContent = "No project";
    noValue.value = "";

    select.appendChild(noValue);

    for (const project of projects) {
      const opt = document.createElement("option");
      opt.textContent = project.name;
      opt.value = project.id;
      select.append(opt);
    }
  }

  function render(todos) {
    todoContainer.replaceChildren();
    if (todos) {
      for (const todo of todos) {
        const todoCard = document.createElement("div");
        todoCard.classList.add("todo-card");
        todoCard.setAttribute("data-key", todo.id);

        const name = document.createElement("h3");

        name.textContent = todo.title;

        const deletebtn = document.createElement("button");
        deletebtn.classList.add("todo-delete");
        deletebtn.textContent = "Delete";
        deletebtn.setAttribute("data-key", todo.id);
        deletebtn.setAttribute("data-project", todo.projectId);

        const date = document.createElement("p");
        date.textContent = todo.date.toLocaleDateString();

        todoCard.appendChild(name);
        todoCard.appendChild(date);
        todoCard.appendChild(deletebtn);

        todoContainer.appendChild(todoCard);
      }
    }
  }

  function bindSelect(handler) {
    todoContainer.addEventListener("click", (event) => {
      const btn = event.target.closest(".todo-delete");
      if (btn) return;
      const todoCard = event.target.closest(".todo-card");
      if (todoCard) {
        handler(todoCard.dataset.key);
      }
    });
  }

  return { render, bindDelete, bindAdd, renderProjectOptions, bindSelect };
}
