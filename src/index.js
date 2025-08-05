import { todoLogic } from "./todo";
import { storage } from "./storage";
import { domController } from "./dom";
import "./style.css";

function init() {
  console.log("Initializing app...");
  console.log("DOM elements check:");
  console.log("Add project button:", document.querySelector("#add-project"));
  console.log("Add project form:", document.querySelector("#add-project-form"));
  console.log("Project form:", document.querySelector("#project-form"));
  console.log("Project name input:", document.querySelector("#project-name"));
  
  // Load projects from localStorage
  todoLogic.projectManager.projects = storage.loadProjects();

  // Track the current project
  let currentProject = "Default";

  // Render initial projects with click handler
  domController.renderProjects(todoLogic.projectManager.projects, (project) => {
    currentProject = project.name;
    document.querySelector("#current-project").textContent = project.name;
    domController.renderTodos(project, currentProject);
  });

  // Render todos for the default project
  domController.renderTodos(todoLogic.projectManager.getProject(currentProject), currentProject);

  // Show todo form when "Add Todo" is clicked
  document.querySelector("#add-todo").addEventListener("click", () => {
    document.querySelector("#add-todo-form").style.display = "block";
  });

  // Handle cancel button
  document.querySelector("#cancel-todo").addEventListener("click", () => {
    document.querySelector("#add-todo-form").style.display = "none";
    document.querySelector("#todo-form").reset();
  });

  // Handle todo form submission
  document.querySelector("#todo-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const title = document.querySelector("#todo-title").value;
    const description = document.querySelector("#todo-description").value;
    const dueDate = document.querySelector("#todo-dueDate").value;
    const priority = document.querySelector("#todo-priority").value;
    const notes = document.querySelector("#todo-notes").value;

    try {
      const todo = todoLogic.createTodo(title, description, dueDate, priority, notes);
      todoLogic.projectManager.addTodoToProject(currentProject, todo);
      storage.saveProjects(todoLogic.projectManager.projects);
      domController.renderTodos(todoLogic.projectManager.getProject(currentProject));
      document.querySelector("#add-todo-form").style.display = "none";
      document.querySelector("#todo-form").reset();
    } catch (error) {
      alert(error.message);
    }
  });

  // Show project form when "Add Project" is clicked
  const addProjectBtn = document.querySelector("#add-project");
  if (addProjectBtn) {
    addProjectBtn.addEventListener("click", () => {
      console.log("Add project button clicked");
      const form = document.querySelector("#add-project-form");
      if (form) {
        form.style.display = "block";
        const nameInput = document.querySelector("#project-name");
        if (nameInput) {
          nameInput.focus();
        }
      } else {
        console.error("Add project form not found");
      }
    });
  } else {
    console.error("Add project button not found");
  }

  // Handle project form cancel button
  const cancelProjectBtn = document.querySelector("#cancel-project");
  if (cancelProjectBtn) {
    cancelProjectBtn.addEventListener("click", () => {
      console.log("Cancel project button clicked");
      const form = document.querySelector("#add-project-form");
      if (form) {
        form.style.display = "none";
        const projectForm = document.querySelector("#project-form");
        if (projectForm) {
          projectForm.reset();
        }
      }
    });
  } else {
    console.error("Cancel project button not found");
  }

  // Handle project form submission
  const projectForm = document.querySelector("#project-form");
  if (projectForm) {
    projectForm.addEventListener("submit", (e) => {
      e.preventDefault();
      console.log("Project form submitted");
      const nameInput = document.querySelector("#project-name");
      if (nameInput) {
        const name = nameInput.value.trim();
        console.log("Project name:", name);
        
        try {
          todoLogic.projectManager.addProject(name);
          console.log("Project added successfully");
          storage.saveProjects(todoLogic.projectManager.projects);
          domController.renderProjects(todoLogic.projectManager.projects, (project) => {
            currentProject = project.name;
            document.querySelector("#current-project").textContent = project.name;
            domController.renderTodos(project, currentProject);
          });
          const form = document.querySelector("#add-project-form");
          if (form) {
            form.style.display = "none";
          }
          projectForm.reset();
        } catch (error) {
          console.error("Error adding project:", error);
          alert(error.message);
        }
      } else {
        console.error("Project name input not found");
      }
    });
  } else {
    console.error("Project form not found");
  }
}

// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', () => {
  console.log("DOM loaded, initializing app...");
  init();
});