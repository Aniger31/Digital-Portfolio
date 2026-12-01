/* ==========================================================================
   LÓGICA DEL PORTAFOLIO (js/app.js)
   --------------------------------------------------------------------------
   PROPÓSITO: tomar los datos y mostrarlos en el HTML. También controla los
   botones, búsqueda, navegación, tema y ventana de detalles.
   RELACIÓN: data.js contiene la información; styles.css define su apariencia.
   ========================================================================== */
(() => {
  "use strict";

  // 1. DATOS Y SELECTORES ----------------------------------------------------
  // Si el usuario guardó cambios desde admin.html, usamos esos datos.
  // Si no existen, utilizamos los datos iniciales de data.js.
  const STORAGE_KEY = "my-digital-portfolio-data";
  let data = window.PORTFOLIO_DATA;
  try {
    const savedData = localStorage.getItem(STORAGE_KEY);
    if (savedData) data = { ...data, ...JSON.parse(savedData) };
  } catch (error) {
    console.warn("No fue posible recuperar los cambios locales.", error);
  }

  // $ busca un elemento; $$ obtiene una lista de elementos.
  const $ = (selector, scope = document) => scope.querySelector(selector);
  const $$ = (selector, scope = document) => [...scope.querySelectorAll(selector)];

  // 2. FUNCIONES DE APOYO ----------------------------------------------------
  // Actualiza texto sin interpretar el contenido como código HTML.
  function setText(selector, value) {
    const element = $(selector);
    if (element && value !== undefined && value !== null) element.textContent = value;
  }

  // Convierte caracteres especiales para evitar que textos se interpreten
  // como etiquetas HTML cuando se construyen tarjetas dinámicamente.
  function escapeHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, char => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
    }[char]));
  }

  // Solo permite enlaces web y de correo. Bloquea protocolos no esperados.
  function safeUrl(url) {
    try {
      const parsed = new URL(url, window.location.href);
      return ["http:", "https:", "mailto:"].includes(parsed.protocol) ? parsed.href : "";
    } catch { return ""; }
  }

  // 3. PERFIL Y CONTENIDO ----------------------------------------------------
  // Coloca los datos personales en los elementos correspondientes del HTML.
  function renderProfile() {
    const p = data.profile;
    setText("#sidebar-name", p.name); setText("#sidebar-role", p.role);
    setText("#hero-first-name", p.firstName || p.name.split(" ")[0].toUpperCase());
    setText("#hero-intro", p.intro); setText("#hero-location", p.location);
    setText("#hero-card-name", p.name); setText("#hero-card-role", p.role);
    setText("#hero-avatar", p.initials);
    $("#hero-avatar")?.setAttribute("aria-label", `Iniciales de ${p.name}`);
    setText("#about-description", p.about); setText("#about-extra", p.aboutExtra);
    setText("#fact-focus", p.focus); setText("#fact-location", p.location); setText("#fact-interest", p.interest);
    setText("#footer-name", p.name);
    const email = safeUrl(`mailto:${p.email}`);
    if (email) $("#email-link").href = email;
    $("#email-link")?.setAttribute("aria-label", `Enviar correo a ${p.email}`);
  }

  // Genera una tarjeta por cada habilidad del arreglo data.skills.
  function renderSkills() {
    $("#skills-list").innerHTML = data.skills.map(skill => `
      <article class="skill-card">
        <span class="skill-symbol" aria-hidden="true">${escapeHTML(skill.symbol)}</span>
        <strong>${escapeHTML(skill.name)}</strong><span>${escapeHTML(skill.category)}</span>
      </article>`).join("");
  }

  // 4. PROYECTOS Y BÚSQUEDA --------------------------------------------------
  // Construye la tarjeta de un proyecto. La función se reutiliza en el listado.
  function projectCard(project) {
    const [a, b] = project.colors || ["#dcebf5", "#a9c8df"];
    return `<article class="project-card">
      <div class="project-art" style="--art-a:${escapeHTML(a)};--art-b:${escapeHTML(b)}" aria-hidden="true"><span>${escapeHTML(project.initials)}</span></div>
      <div class="project-card-body">
        <div class="project-meta"><span>${escapeHTML(project.category)}</span><span>${escapeHTML(project.year)}</span></div>
        <h3>${escapeHTML(project.name)}</h3><p>${escapeHTML(project.description)}</p>
        <div class="tag-list">${project.technologies.map(t => `<span class="tag">${escapeHTML(t)}</span>`).join("")}</div>
        <button class="text-button" type="button" data-project="${escapeHTML(project.id)}">Ver detalles <span aria-hidden="true">↗</span></button>
      </div></article>`;
  }

  // Filtra por nombre, categoría, descripción o tecnología.
  function renderProjects(query = "") {
    const normalized = query.trim().toLocaleLowerCase("es");
    const filtered = data.projects.filter(project =>
      [project.name, project.category, project.description, ...project.technologies]
        .join(" ").toLocaleLowerCase("es").includes(normalized));
    $("#projects-list").innerHTML = filtered.map(projectCard).join("");
    $("#projects-empty").hidden = filtered.length !== 0;
    $("#projects-list").setAttribute("aria-label", `${filtered.length} proyectos encontrados`);
  }

  // 5. FORMACIÓN, CERTIFICACIONES Y REDES -----------------------------------
  function renderEducation() {
    $("#education-list").innerHTML = data.education.map(item => `
      <article class="timeline-item"><strong>${escapeHTML(item.title)}</strong>
      <span>${escapeHTML(item.institution)} · ${escapeHTML(item.period)}</span><p>${escapeHTML(item.description)}</p></article>`).join("");
    $("#certifications-list").innerHTML = data.certifications.map(item => `
      <article class="cert-item"><strong>${escapeHTML(item.title)}</strong>
      <span>${escapeHTML(item.issuer)} · ${escapeHTML(item.year)}</span></article>`).join("");
  }
  function renderSocials() {
    $("#social-links").innerHTML = data.socials.map(item => {
      const url = safeUrl(item.url);
      return url ? `<a href="${escapeHTML(url)}" target="_blank" rel="noopener noreferrer">${escapeHTML(item.label)} ↗</a>` : "";
    }).join("");
  }

  // 6. DIÁLOGO DE DETALLES ---------------------------------------------------
  // Muestra información ampliada sin navegar a otra página.
  function showProject(id, trigger) {
    const project = data.projects.find(item => item.id === id);
    if (!project) return;
    const [a, b] = project.colors || ["#dcebf5", "#a9c8df"];
    const link = safeUrl(project.url); const repo = safeUrl(project.repository);
    $("#dialog-content").innerHTML = `
      <div class="dialog-art" style="--art-a:${escapeHTML(a)};--art-b:${escapeHTML(b)}" aria-hidden="true">${escapeHTML(project.initials)}</div>
      <div class="dialog-content"><p class="eyebrow">${escapeHTML(project.category)} · ${escapeHTML(project.year)}</p>
      <h2 id="dialog-title">${escapeHTML(project.name)}</h2><p>${escapeHTML(project.description)}</p>
      <div class="dialog-detail-grid"><div class="dialog-detail"><strong>Objetivo</strong><span>${escapeHTML(project.objective)}</span></div>
      <div class="dialog-detail"><strong>Proceso</strong><span>${escapeHTML(project.process)}</span></div></div>
      <strong>Tecnologías</strong><div class="tag-list">${project.technologies.map(t => `<span class="tag">${escapeHTML(t)}</span>`).join("")}</div>
      <div class="hero-actions">${link ? `<a class="button button-primary" href="${escapeHTML(link)}" target="_blank" rel="noopener noreferrer">Ver proyecto ↗</a>` : ""}
      ${repo ? `<a class="button button-secondary" href="${escapeHTML(repo)}" target="_blank" rel="noopener noreferrer">Repositorio ↗</a>` : ""}</div></div>`;
    const dialog = $("#project-dialog");
    dialog.dataset.returnFocus = id; dialog.showModal(); $("#dialog-close").focus();
  }
  function closeDialog() { $("#project-dialog").close(); }

  // 7. TEMA VISUAL Y PERSONALIZACIÓN ----------------------------------------
  function applyCustomTheme() {
    const themeSettings = data.appearance || {};
    const root = document.documentElement;
    if (themeSettings.accent) root.style.setProperty("--accent", themeSettings.accent);
    if (themeSettings.accentStrong) root.style.setProperty("--accent-strong", themeSettings.accentStrong);
    if (themeSettings.font) root.style.setProperty("--font-display", `"${themeSettings.font}", sans-serif`);
    // Las secciones se pueden ocultar desde el editor.
    Object.entries(data.visibility || {}).forEach(([section, visible]) => {
      const element = document.getElementById(section);
      if (element) element.hidden = visible === false;
    });
  }
  function applyTheme(theme) {
    document.documentElement.dataset.theme = theme;
    const dark = theme === "dark";
    $("#theme-label").textContent = dark ? "Modo claro" : "Modo oscuro";
    $("#theme-icon").textContent = dark ? "☀" : "☾";
    $("#theme-toggle").setAttribute("aria-label", dark ? "Cambiar a modo claro" : "Cambiar a modo oscuro");
    $('meta[name="theme-color"]')?.setAttribute("content", dark ? "#111b2a" : "#f4f7fa");
  }
  function setupTheme() {
    let saved = null;
    try { saved = localStorage.getItem("portfolio-theme"); } catch (error) { /* El tema seguirá funcionando sin almacenamiento. */ }
    const prefersDark = window.matchMedia?.("(prefers-color-scheme: dark)").matches;
    applyTheme(saved || (prefersDark ? "dark" : "light"));
    $("#theme-toggle").addEventListener("click", () => {
      const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
      applyTheme(next);
      try { localStorage.setItem("portfolio-theme", next); } catch (error) { console.warn("No se pudo guardar el tema."); }
    });
  }

  // 8. NAVEGACIÓN Y MENÚ MÓVIL ----------------------------------------------
  function setupNavigation() {
    const links = $$(".nav-link");
    const sections = links.map(link => $(link.getAttribute("href"))).filter(Boolean);
    // IntersectionObserver detecta qué sección está visible para marcarla.
    if ("IntersectionObserver" in window) {
      const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) links.forEach(link => {
            const active = link.dataset.nav === entry.target.id;
            link.classList.toggle("active", active);
            if (active) link.setAttribute("aria-current", "location");
            else link.removeAttribute("aria-current");
          });
        });
      }, { rootMargin: "-25% 0px -60% 0px" });
      sections.forEach(section => observer.observe(section));
    }
  }
  function setupMenu() {
    const menu = $("#sidebar"), button = $("#menu-toggle");
    button.addEventListener("click", () => {
      const open = menu.classList.toggle("is-open");
      button.setAttribute("aria-expanded", String(open));
      button.querySelector('[aria-hidden="true"]').textContent = open ? "×" : "☰";
      button.querySelector(".sr-only").textContent = open ? "Cerrar menú de navegación" : "Abrir menú de navegación";
    });
    $$(".nav-link").forEach(link => link.addEventListener("click", () => {
      menu.classList.remove("is-open"); button.setAttribute("aria-expanded", "false");
      button.querySelector('[aria-hidden="true"]').textContent = "☰";
      button.querySelector(".sr-only").textContent = "Abrir menú de navegación";
    }));
    document.addEventListener("keydown", event => {
      if (event.key === "Escape" && menu.classList.contains("is-open")) {
        menu.classList.remove("is-open"); button.setAttribute("aria-expanded", "false"); button.focus();
      }
    });
  }

  // 9. EVENTOS E INICIALIZACIÓN ---------------------------------------------
  function setupEvents() {
    $("#project-search").addEventListener("input", event => renderProjects(event.target.value));
    $("#projects-list").addEventListener("click", event => {
      const button = event.target.closest("[data-project]");
      if (button) showProject(button.dataset.project, button);
    });
    $("#dialog-close").addEventListener("click", closeDialog);
    $("#project-dialog").addEventListener("click", event => { if (event.target === $("#project-dialog")) closeDialog(); });
    $("#project-dialog").addEventListener("close", () => {
      const id = $("#project-dialog").dataset.returnFocus;
      const trigger = $(`[data-project="${CSS.escape(id)}"]`); trigger?.focus();
    });
    $("#current-year").textContent = new Date().getFullYear();
  }
  function init() {
    applyCustomTheme();
    renderProfile(); renderSkills(); renderProjects(); renderEducation(); renderSocials();
    setupTheme(); setupNavigation(); setupMenu(); setupEvents();
  }
  document.addEventListener("DOMContentLoaded", init);
})();
