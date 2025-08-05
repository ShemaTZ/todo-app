import { format, isValid } from "date-fns";

export const todoLogic = {
  createTodo(title, description, dueDate, priority, notes = "", checklist = []) {
    if (!title || !isValid(new Date(dueDate))) {
      throw new Error("Title and valid due date are required");
    }
    return {
      title,
      description,
      dueDate: format(new Date(dueDate), "yyyy-MM-dd"),
      priority,
      notes,
      checklist,
      completed: false,
    };
  },

  projectManager: {
    projects: [{ name: "Default", todos: [] }],
    addProject(name) {
      console.log("addProject called with name:", name);
      console.log("Current projects:", this.projects);
      if (!name || this.projects.some((p) => p.name === name)) {
        throw new Error("Project name must be unique and non-empty");
      }
      this.projects.push({ name, todos: [] });
      console.log("Project added. New projects:", this.projects);
    },
    getProject(name) {
      return this.projects.find((p) => p.name === name) || this.projects[0];
    },
    addTodoToProject(projectName, todo) {
      this.getProject(projectName).todos.push(todo);
    },
    toggleTodoComplete(projectName, todoIndex) {
      const project = this.getProject(projectName);
      project.todos[todoIndex].completed = !project.todos[todoIndex].completed;
    },
    deleteTodo(projectName, todoIndex) {
      const project = this.getProject(projectName);
      project.todos.splice(todoIndex, 1);
    },
    deleteProject(projectIndex) {
      if (projectIndex === 0) {
        throw new Error("Cannot delete the Default project");
      }
      this.projects.splice(projectIndex, 1);
    },
  },
};