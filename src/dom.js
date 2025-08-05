import { todoLogic } from "./todo";
import { storage } from "./storage";

export const domController = {
  renderProjects(projects, onProjectClick) {
    const projectList = document.querySelector("#project-list");
    projectList.innerHTML = "";
    projects.forEach((project, index) => {
      const li = document.createElement("li");
      li.classList.add("project-item");
      
      const projectContent = document.createElement("div");
      projectContent.classList.add("project-content");
      
      const projectName = document.createElement("span");
      projectName.textContent = project.name;
      projectName.classList.add("project-name");
      projectContent.appendChild(projectName);
      
      const deleteBtn = document.createElement("button");
      deleteBtn.textContent = "×";
      deleteBtn.classList.add("delete-project-btn");
      deleteBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        if (project.name === "Default") {
          alert("Cannot delete the Default project!");
          return;
        }
        if (confirm(`Are you sure you want to delete "${project.name}"? This will also delete all todos in this project.`)) {
          todoLogic.projectManager.deleteProject(index);
          storage.saveProjects(todoLogic.projectManager.projects);
          this.renderProjects(todoLogic.projectManager.projects, onProjectClick);
          // Switch to Default project if current project was deleted
          const currentProjectElement = document.querySelector("#current-project");
          if (currentProjectElement.textContent === project.name) {
            currentProjectElement.textContent = "Default";
            const defaultProject = todoLogic.projectManager.getProject("Default");
            this.renderTodos(defaultProject, "Default");
          }
        }
      });
      projectContent.appendChild(deleteBtn);
      
      // Add click event to switch projects
      li.addEventListener("click", () => {
        if (onProjectClick) {
          onProjectClick(project);
        }
      });
      
      li.appendChild(projectContent);
      projectList.appendChild(li);
    });
  },
  renderTodos(project, currentProject) {
    const todoList = document.querySelector("#todo-list");
    todoList.innerHTML = "";
    
    if (project.todos.length === 0) {
      const emptyMessage = document.createElement("p");
      emptyMessage.textContent = "No todos in this project yet. Add one to get started!";
      emptyMessage.classList.add("empty-message");
      todoList.appendChild(emptyMessage);
      return;
    }
    
    project.todos.forEach((todo, index) => {
      const li = document.createElement("li");
      li.classList.add("todo-item");
      if (todo.priority) {
        li.classList.add(todo.priority);
      }
      if (todo.completed) li.classList.add("completed");
      
      const todoContent = document.createElement("div");
      todoContent.classList.add("todo-content");
      
      const title = document.createElement("h4");
      title.textContent = todo.title;
      todoContent.appendChild(title);
      
      const dueDate = document.createElement("span");
      dueDate.textContent = `Due: ${todo.dueDate}`;
      dueDate.classList.add("due-date");
      todoContent.appendChild(dueDate);
      
      if (todo.description) {
        const description = document.createElement("p");
        description.textContent = todo.description;
        description.classList.add("description");
        todoContent.appendChild(description);
      }
      
      li.appendChild(todoContent);

      const buttonContainer = document.createElement("div");
      buttonContainer.classList.add("button-container");

      // Add complete toggle
      const completeBtn = document.createElement("button");
      completeBtn.textContent = todo.completed ? "✓" : "○";
      completeBtn.classList.add("complete-btn");
      if (todo.completed) {
        completeBtn.classList.add("completed");
      }
      completeBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        todoLogic.projectManager.toggleTodoComplete(currentProject, index);
        storage.saveProjects(todoLogic.projectManager.projects);
        this.renderTodos(project, currentProject);
      });
      buttonContainer.appendChild(completeBtn);

      // Add edit button
      const editBtn = document.createElement("button");
      editBtn.textContent = "Edit";
      editBtn.classList.add("edit-btn");
      editBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        this.showTodoDetails(currentProject, index);
      });
      buttonContainer.appendChild(editBtn);

      // Add delete button
      const deleteBtn = document.createElement("button");
      deleteBtn.textContent = "×";
      deleteBtn.classList.add("delete-btn");
      deleteBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        if (confirm("Are you sure you want to delete this todo?")) {
          todoLogic.projectManager.deleteTodo(currentProject, index);
          storage.saveProjects(todoLogic.projectManager.projects);
          this.renderTodos(project, currentProject);
        }
      });
      buttonContainer.appendChild(deleteBtn);

      li.appendChild(buttonContainer);
      todoList.appendChild(li);
    });
  },
  showTodoDetails(projectName, todoIndex) {
    const project = todoLogic.projectManager.getProject(projectName);
    const todo = project.todos[todoIndex];
    const details = document.querySelector("#todo-details");
    const form = document.querySelector("#edit-todo-form");

    // Populate form
    document.querySelector("#edit-title").value = todo.title;
    document.querySelector("#edit-description").value = todo.description;
    document.querySelector("#edit-dueDate").value = todo.dueDate;
    document.querySelector("#edit-priority").value = todo.priority;
    document.querySelector("#edit-notes").value = todo.notes;

    // Show details
    details.style.display = "block";

    // Handle form submission
    form.onsubmit = (e) => {
      e.preventDefault();
      try {
        const updatedTodo = todoLogic.createTodo(
          document.querySelector("#edit-title").value,
          document.querySelector("#edit-description").value,
          document.querySelector("#edit-dueDate").value,
          document.querySelector("#edit-priority").value,
          document.querySelector("#edit-notes").value
        );
        project.todos[todoIndex] = updatedTodo;
        storage.saveProjects(todoLogic.projectManager.projects);
        this.renderTodos(project, projectName);
        details.style.display = "none";
      } catch (error) {
        alert(error.message);
      }
    };
  },
};

