/* ==========================================================================
   DATOS DEL PORTAFOLIO (js/data.js)
   --------------------------------------------------------------------------
   PROPÓSITO: guardar el contenido que aparece en la página.
   QUÉ PUEDES CAMBIAR: textos, habilidades, proyectos, estudios, certificados
   y enlaces. No necesitas modificar app.js para cambiar esta información.
   CÓMO AGREGAR ELEMENTOS: duplica un objeto dentro del arreglo correspondiente,
   cambia sus valores y conserva las comas entre elementos.
   ========================================================================== */

window.PORTFOLIO_DATA = {
  // Información personal que aparece en Inicio, Sobre mí y Contacto.
  profile: {
    name: "Alexandra Navarro",
    role: "Desarrolladora web",
    firstName: "ALEXANDRA",
    initials: "AN",
    location: "Monterrey, México",
    focus: "Desarrollo web",
    interest: "Aprendizaje continuo",
    email: "hola@ejemplo.com",
    intro: "Soy desarrolladora web en formación. Me gusta transformar ideas en experiencias digitales útiles, accesibles y bien pensadas.",
    about: "Me interesa crear soluciones digitales que combinen funcionalidad, claridad y una buena experiencia para las personas. Disfruto aprender nuevas tecnologías y convertir cada proyecto en una oportunidad para mejorar.",
    aboutExtra: "Actualmente estoy fortaleciendo mis habilidades en desarrollo web, diseño de interfaces y resolución de problemas."
  },

  // Arreglo de habilidades. Cada objeto representa una tarjeta.
  skills: [
    { name: "HTML", category: "Estructura web", symbol: "5" },
    { name: "CSS", category: "Estilos y diseño", symbol: "#" },
    { name: "JavaScript", category: "Interactividad", symbol: "JS" },
    { name: "React", category: "Interfaces", symbol: "R" },
    { name: "Git", category: "Control de versiones", symbol: "⌘" },
    { name: "Figma", category: "Diseño de interfaces", symbol: "F" },
    { name: "Java", category: "Programación", symbol: "J" },
    { name: "Accesibilidad web", category: "Experiencia inclusiva", symbol: "◎" }
  ],

  // Cada proyecto tiene un id único para poder abrir sus detalles.
  projects: [
    {
      id: "organizador", name: "Organizador de tareas", category: "Desarrollo web", year: "2025", initials: "OT",
      colors: ["#d9eaf5", "#a8c9df"],
      description: "Aplicación web para organizar actividades, priorizar pendientes y mantener el seguimiento de tareas.",
      objective: "Crear una herramienta sencilla que ayude a organizar actividades personales y académicas.",
      process: "Se definieron las necesidades principales, se diseñó una interfaz clara y se implementaron interacciones con JavaScript.",
      technologies: ["HTML", "CSS", "JavaScript"], url: "", repository: ""
    },
    {
      id: "clima", name: "Panel de información", category: "Interfaz y datos", year: "2025", initials: "PI",
      colors: ["#e2e9f2", "#b7c9dd"],
      description: "Propuesta de interfaz para consultar información de forma ordenada y facilitar su lectura.",
      objective: "Presentar datos relevantes mediante jerarquías visuales y componentes fáciles de identificar.",
      process: "Se organizaron los contenidos por prioridad y se construyeron componentes reutilizables.",
      technologies: ["HTML", "CSS", "JavaScript"], url: "", repository: ""
    },
    {
      id: "sitio", name: "Sitio web personal", category: "Proyecto personal", year: "2024", initials: "SW",
      colors: ["#e3eee9", "#b7d6ca"],
      description: "Sitio web adaptable que reúne información personal, intereses y formas de contacto.",
      objective: "Practicar estructura semántica, diseño responsive y navegación intuitiva.",
      process: "Se creó una estructura de secciones, se definieron estilos reutilizables y se probaron distintos tamaños de pantalla.",
      technologies: ["HTML", "CSS"], url: "", repository: ""
    },
    {
      id: "prototipo", name: "Prototipo de aplicación", category: "Diseño UX/UI", year: "2024", initials: "UX",
      colors: ["#eee5f2", "#d3c0e2"],
      description: "Prototipo conceptual centrado en simplificar una tarea cotidiana mediante una experiencia clara.",
      objective: "Explorar cómo la organización de la información puede mejorar la experiencia de uso.",
      process: "Se identificó un problema, se planteó un flujo y se elaboraron pantallas de baja y media fidelidad.",
      technologies: ["Figma", "UX/UI"], url: "", repository: ""
    }
  ],

  // Estudios y experiencias formativas.
  education: [
    { title: "Ciencias Computacionales", institution: "Nombre de tu universidad", period: "2023 — Actualidad", description: "Formación en programación, desarrollo de software y fundamentos de computación." },
    { title: "Formación complementaria", institution: "Cursos y aprendizaje independiente", period: "En curso", description: "Aprendizaje continuo en tecnologías y herramientas digitales." }
  ],

  // Cursos y certificaciones obtenidos.
  certifications: [
    { title: "Build an AI Agent", issuer: "IBM SkillsBuild", year: "2026" },
    { title: "Agrega tu certificación", issuer: "Institución o plataforma", year: "Año" }
  ],

  // Enlaces externos. Deja url vacío si no quieres mostrar una red.
  socials: [
    { label: "LinkedIn", url: "https://www.linkedin.com/" },
    { label: "GitHub", url: "https://github.com/" },
    { label: "Instagram", url: "https://www.instagram.com/" }
  ]
};
