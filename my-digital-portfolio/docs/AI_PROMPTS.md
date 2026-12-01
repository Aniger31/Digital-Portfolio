# Laboratorio de prompts para IBM Bob

Usa los modos de Bob de manera intencional. Si el IDE permite referenciar archivos, incluye rutas como `@/js/app.js` o `@/docs/PROJECT_CONTEXT.md`.

## Ask — comprender
**Prompt 1**
> Explícame `@/js/app.js` como si fuera principiante. Divide la explicación por secciones y relaciona cada función con HTML, CSS o JavaScript. No modifiques ningún archivo.

**Prompt 2**
> En `@/index.html`, identifica las etiquetas semánticas y explica por qué se utilizan. No cambies el código.

## Plan — preparar una mejora
**Prompt 3**
> Quiero agregar un filtro por categoría a los proyectos. Analiza `@/index.html` y `@/js/app.js`. Primero crea un plan de cambios, explica qué conceptos aprenderé y enumera pruebas. No implementes todavía.

## Agent — implementar
**Prompt 4**
> Implementa el filtro por categoría siguiendo el plan aprobado. Mantén JavaScript vanilla, diseño responsive, accesibilidad y comentarios educativos. Al terminar, resume los cambios y cómo probarlos.

## Revisar y aprender
**Prompt 5**
> Revisa los cambios que acabas de hacer. Señala posibles errores, explica cada parte nueva y crea una lista de pruebas manuales. No agregues funcionalidades adicionales.

## Reglas para trabajar con IA
- Pide explicación antes de pedir implementación.
- Revisa el plan antes de autorizar cambios grandes.
- Trabaja en cambios pequeños.
- Comprueba los archivos modificados y prueba la funcionalidad.
- Si no entiendes una solución, pide una explicación con un ejemplo sencillo.
- No compartas contraseñas, llaves, información personal sensible o datos privados.
