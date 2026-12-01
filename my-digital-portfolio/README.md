# My Digital Portfolio — Workshop Edition

Proyecto educativo para construir y personalizar un portafolio web con **HTML, CSS y JavaScript vanilla**. Está pensado para principiantes e intermedios y utiliza IBM Bob como profesora, asistente de desarrollo y colaboradora.

## Qué incluye

- Portafolio responsive con navegación por secciones.
- Presentación, sobre mí, habilidades, proyectos, formación, certificaciones y contacto.
- Búsqueda de proyectos y ventana de detalles.
- Tema claro/oscuro.
- Editor local (`admin.html`) para modificar perfil, agregar/editar/eliminar proyectos, personalizar acentos y tipografía, y mostrar u ocultar secciones.
- Guardado local con `localStorage`; no requiere servidor ni cuenta.
- Documentación, guía de actividades, retos y prompts para IBM Bob.

## Cómo iniciar

1. Descomprime la carpeta completa.
2. Abre `index.html` en un navegador o usa la vista previa local de tu editor.
3. Selecciona **Editar portafolio** para abrir `admin.html`.
4. Cambia tu perfil y agrega proyectos. Guarda y abre el portafolio para revisar los cambios.
5. Para editar habilidades, formación, certificaciones y redes, modifica `js/data.js` siguiendo los comentarios. Si ya guardaste información desde el editor, primero restaura los datos de ejemplo para evitar que la copia de `localStorage` tenga prioridad sobre el archivo.

No necesita Node.js, paquetes, compilación ni backend. Google Fonts requiere internet; existen fuentes de respaldo si no hay conexión.

## Estructura

```text
my-digital-portfolio/
├── index.html                 # Estructura de la página pública
├── admin.html                 # Editor local
├── css/
│   ├── styles.css             # Apariencia del portafolio
│   └── admin.css              # Apariencia del editor
├── js/
│   ├── data.js                # Datos iniciales
│   ├── app.js                 # Renderizado e interacciones públicas
│   └── admin.js               # Lógica del editor
├── docs/                      # Guías, diseño, accesibilidad y actividades
└── .bob/rules/                # Reglas de contexto para IBM Bob
```

## Dónde modificar

| Quiero cambiar… | Archivo o herramienta |
|---|---|
| Mi información y proyectos | `admin.html` |
| Habilidades, formación, certificados y redes | `js/data.js` |
| Estructura y textos fijos | `index.html` |
| Colores, espaciado y componentes | `css/styles.css` |
| Cómo se muestran los datos y las interacciones | `js/app.js` |
| Editor y operaciones de guardado | `js/admin.js` |

## Qué se guarda y qué no

El editor almacena la información en el `localStorage` del navegador. Esto permite conservar cambios en ese navegador, pero no sincroniza dispositivos, no crea usuarios, no tiene seguridad de administración y no publica el sitio. Para el taller se trabaja localmente; la publicación y un backend quedan fuera del alcance.

## Consideraciones

- Los datos de Alexandra Navarro son ejemplos: reemplázalos.
- Los enlaces sociales de muestra deben cambiarse o dejarse vacíos.
- El editor no tiene autenticación: no lo uses como panel administrativo de un sitio público real.
- No agregues información personal sensible.
- La accesibilidad se trabaja como criterio de diseño, pero no se declara conformidad WCAG sin pruebas especializadas.

## Pruebas recomendadas

1. Revisa el portafolio en móvil y escritorio.
2. Navega con teclado y comprueba el foco visible.
3. Cambia el tema claro/oscuro.
4. Busca proyectos con resultados y sin resultados.
5. Abre/cierra el detalle de un proyecto.
6. Edita perfil y proyectos desde el panel; actualiza el portafolio.
7. Oculta y vuelve a mostrar una sección.
8. Usa restaurar datos de ejemplo y confirma que los cambios locales se eliminan.
