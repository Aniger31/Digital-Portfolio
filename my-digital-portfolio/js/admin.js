/* EDITOR LOCAL: administra perfil, proyectos, apariencia y visibilidad. */
(() => {
  "use strict";
  const KEY = "my-digital-portfolio-data";
  const $ = (selector, scope = document) => scope.querySelector(selector);
  let portfolio = structuredClone(window.PORTFOLIO_DATA);

  // Recupera la versión guardada en este navegador, si existe.
  try { const saved = localStorage.getItem(KEY); if (saved) portfolio = { ...portfolio, ...JSON.parse(saved) }; }
  catch (error) { console.warn("No se pudieron leer los datos locales.", error); }

  // Guarda una copia completa para que index.html pueda mostrar los cambios.
  function saveData(message = "Cambios guardados en este navegador.") {
    try { localStorage.setItem(KEY, JSON.stringify(portfolio)); showToast(message); }
    catch (error) { showToast("No fue posible guardar. Revisa la configuración del navegador."); }
  }
  function showToast(message) {
    const toast = $("#admin-toast"); toast.textContent = message; toast.classList.add("visible");
    window.setTimeout(() => toast.classList.remove("visible"), 2600);
  }
  function fillProfile() {
    const form = $("#profile-form");
    Object.entries(portfolio.profile).forEach(([key, value]) => { if (form.elements[key]) form.elements[key].value = value; });
  }
  function readProfile() {
    const form = $("#profile-form");
    Object.keys(portfolio.profile).forEach(key => { if (form.elements[key]) portfolio.profile[key] = form.elements[key].value.trim(); });
  }

  // Dibuja la lista de proyectos con botones para editar y eliminar.
  function renderProjectList() {
    $("#project-admin-list").innerHTML = portfolio.projects.map(project => `
      <article class="admin-list-item"><div><strong>${escapeHTML(project.name)}</strong><span>${escapeHTML(project.category)} · ${escapeHTML(project.year)}</span></div>
      <div class="admin-item-actions"><button type="button" class="small-action" data-edit="${escapeHTML(project.id)}">Editar</button><button type="button" class="small-action danger" data-delete="${escapeHTML(project.id)}">Eliminar</button></div></article>`).join("");
  }
  function escapeHTML(value) { return String(value ?? "").replace(/[&<>"']/g, char => ({ "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;" }[char])); }
  function clearProjectForm() { $("#project-form").reset(); $("#project-form").elements.id.value = ""; $("#project-form").elements.colorA.value = "#d9eaf5"; $("#project-form").elements.colorB.value = "#a8c9df"; $("#project-save").textContent = "Agregar proyecto"; $("#project-cancel").hidden = true; }
  function editProject(id) {
    const project = portfolio.projects.find(item => item.id === id); if (!project) return;
    const form = $("#project-form");
    Object.entries({ ...project, colorA: project.colors?.[0], colorB: project.colors?.[1], technologies: project.technologies.join(", ") }).forEach(([key, value]) => { if (form.elements[key]) form.elements[key].value = value ?? ""; });
    $("#project-save").textContent = "Guardar cambios"; $("#project-cancel").hidden = false; form.scrollIntoView({ behavior: "smooth", block: "start" });
  }
  function saveProject(event) {
    event.preventDefault(); const form = event.currentTarget; const values = Object.fromEntries(new FormData(form).entries());
    const project = {
      id: values.id || `proyecto-${Date.now()}`, name: values.name.trim(), category: values.category.trim(), year: values.year.trim(), initials: values.initials.trim().toUpperCase(),
      description: values.description.trim(), objective: values.objective.trim(), process: values.process.trim(),
      technologies: values.technologies.split(",").map(item => item.trim()).filter(Boolean), url: values.url.trim(), repository: values.repository.trim(), colors: [values.colorA, values.colorB]
    };
    const existing = portfolio.projects.findIndex(item => item.id === project.id);
    if (existing >= 0) portfolio.projects[existing] = project; else portfolio.projects.push(project);
    saveData(existing >= 0 ? "Proyecto actualizado." : "Proyecto agregado."); renderProjectList(); clearProjectForm();
  }
  function setupAppearance() {
    const appearance = portfolio.appearance || { accent: "#3478a8", accentStrong: "#245c83", font: "Space Grotesk" };
    $("#accent-color").value = appearance.accent; $("#accent-strong").value = appearance.accentStrong; $("#font-choice").value = appearance.font;
    $("#appearance-save").addEventListener("click", () => {
      portfolio.appearance = { accent: $("#accent-color").value, accentStrong: $("#accent-strong").value, font: $("#font-choice").value };
      saveData("Apariencia guardada. Abre el portafolio para verla.");
    });
  }
  function setupVisibility() {
    const visibility = portfolio.visibility || {};
    $$('[data-section]').forEach(input => { input.checked = visibility[input.dataset.section] !== false; });
    $("#visibility-save").addEventListener("click", () => {
      portfolio.visibility = {}; $$('[data-section]').forEach(input => { portfolio.visibility[input.dataset.section] = input.checked; });
      saveData("Visibilidad de secciones actualizada.");
    });
  }
  const $$ = (selector, scope = document) => [...scope.querySelectorAll(selector)];
  function init() {
    fillProfile(); renderProjectList(); setupAppearance(); setupVisibility();
    $("#profile-form").addEventListener("submit", event => { event.preventDefault(); readProfile(); saveData("Perfil actualizado."); });
    $("#project-form").addEventListener("submit", saveProject);
    $("#project-cancel").addEventListener("click", clearProjectForm);
    $("#project-admin-list").addEventListener("click", event => {
      const edit = event.target.closest("[data-edit]"); const remove = event.target.closest("[data-delete]");
      if (edit) editProject(edit.dataset.edit);
      if (remove && confirm("¿Quieres eliminar este proyecto?")) { portfolio.projects = portfolio.projects.filter(item => item.id !== remove.dataset.delete); saveData("Proyecto eliminado."); renderProjectList(); }
    });
    $("#reset-data").addEventListener("click", () => {
      if (!confirm("Esto elimina los cambios locales y restaura los datos de ejemplo. ¿Continuar?")) return;
      localStorage.removeItem(KEY); portfolio = structuredClone(window.PORTFOLIO_DATA); fillProfile(); renderProjectList(); setupAppearance(); setupVisibility(); clearProjectForm(); showToast("Datos de ejemplo restaurados.");
    });
  }
  document.addEventListener("DOMContentLoaded", init);
})();
