export const storage = {
  saveProjects(projects) {
    localStorage.setItem("projects", JSON.stringify(projects));
  },
  loadProjects() {
    const projects = JSON.parse(localStorage.getItem("projects"));
    return projects && projects.length > 0
      ? projects
      : [{ name: "Default", todos: [] }];
  },
};