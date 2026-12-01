# Contexto del proyecto para IBM Bob

## Proyecto
My Digital Portfolio — Workshop Edition. Plantilla educativa para crear un portafolio web personal, con una interfaz pública y un editor local.

## Objetivo de aprendizaje
Que participantes principiantes e intermedios comprendan HTML, CSS y JavaScript mientras construyen un portafolio propio. Deben poder explicar la función de las secciones principales y modificar el contenido.

## Público y restricciones
- Nivel principiante a intermedio; retos avanzados opcionales.
- Se trabaja en local; no se publica durante el taller.
- Sin React, backend, autenticación, base de datos ni APIs externas.
- No añadir complejidad si no aporta aprendizaje.

## Arquitectura
- `index.html`: estructura semántica de la página pública.
- `admin.html`: formulario de edición local.
- `css/styles.css`: estilos públicos y variables de diseño.
- `css/admin.css`: estilos del editor.
- `js/data.js`: datos iniciales en objetos y arreglos.
- `js/app.js`: renderizado, navegación, búsqueda, diálogo y tema.
- `js/admin.js`: edición de perfil/proyectos/apariencia/visibilidad y persistencia.
- `localStorage`: almacenamiento del navegador, sin sincronización.

## Diseño
Minimalista y tecnológico, base azul profundo, azul acento, azul hielo, blanco y grises. Identidad flexible, modo claro/oscuro, cards redondeadas y diseño responsive.

## Rol de IBM Bob
Bob puede explicar (Ask), planear cambios (Plan) e implementarlos (Agent). No debe resolver todo sin explicar. Al modificar, debe preservar funcionalidad, accesibilidad, diseño responsive y el alcance local.

## Reglas
1. Antes de editar, revisar el archivo y explicar qué se modificará.
2. Mantener HTML, CSS y JavaScript vanilla.
3. No agregar dependencias o servicios externos sin autorización.
4. No reemplazar datos reales por datos inventados.
5. Explicar cada cambio y proponer una prueba manual.
6. Mantener comentarios educativos y código legible para principiantes.
