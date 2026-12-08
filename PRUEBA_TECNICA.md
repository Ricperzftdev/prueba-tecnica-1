# Prueba técnica frontend junior

**Tiempo sugerido:** 30–45 minutos.

Este proyecto ya incluye Next.js, React, TypeScript y Tailwind. Convierte la página inicial (`app/page.tsx`) en una lista sencilla de tareas.

## Lo que tienes que hacer

1. Mostrar una lista con dos tareas iniciales.
2. Añadir una tarea desde un campo de texto y un botón. No permitir tareas vacías ni formadas solo por espacios.
3. Permitir marcar cada tarea como completada. Las completadas deben verse diferentes.

La página debe poder usarse en móvil y con teclado. Puedes usar los archivos y componentes que consideres necesarios. No hace falta guardar datos, crear un backend ni instalar dependencias.

## Entrega

Deja el código funcionando en este repositorio. Comprueba que `pnpm lint` se ejecuta sin errores. Se evaluarán el funcionamiento, la claridad del código y la facilidad de uso.

## Preguntas para responder por el chat

1. ¿Por qué necesita ejecutarse en el cliente la parte que añade y completa tareas?
R. Porque hace uso de interaciones y de hooks como lo es useState
2. ¿Cómo evitas guardar una tarea que contiene solo espacios?
R. Usando el metodo .trim() para eliminar los espacios vacios y asi solo evaluar el texto
3. ¿Qué comprobarías antes de dar la prueba por terminada?
R. Nada, funciona perfecto
