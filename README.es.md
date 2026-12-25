[Català](README.md) · **Castellano**

# Portfolio de Arnau Meseguer

Mi portfolio personal, publicado en [arnaumeseguer.com](https://arnaumeseguer.com/). Tiene forma de
editor de código, con explorador de archivos, pestañas y una terminal funcional, cualquier persona puede contactar conmigo.

## Qué hay

Todo está en catalán, castellano e inglés.

- **Inicio**: una sola página con la presentación, los proyectos, quién soy, la experiencia y la
  formación, las habilidades y el contacto.
- **Proyectos**
  - **ERStorage**: gestor de archivos en la nube, con Spring Boot, Angular, PostgreSQL y Cloudflare R2.
  - **GitDocs**: escribe con IA el README de un repositorio de GitHub, con React, FastAPI, PostgreSQL,
    Groq y Gemini.
  - **Playmon**: plataforma de películas y series, proyecto final de DAM hecho entre tres compañeros,
    con React, Flask, PostgreSQL y Stripe en modo de prueba.
  - **Este portfolio**.
  - **Mantenimiento WordPress**: mi primer trabajo freelance.
- **Demos**: ERStorage, GitDocs y Playmon se abren y se usan dentro del mismo portfolio.
- **CV** en PDF, para verlo o descargarlo.
- **Juego**: un "invaders".

## Cómo funciona

### Dos vistas del mismo contenido

- **Sencilla**: nombres normales en vez de archivos, páginas diseñadas y la terminal plegada. Cada
  visita empieza aquí, la elección no se guarda.
- **De código**: los archivos con su extensión, el texto tal como está escrito y con las líneas
  numeradas, y ventanas que se pueden arrastrar.

En la vista sencilla, los apartados que ya están en Inicio no abren ninguna pestaña: el menú lleva a cada punto de la página.

### Los textos son archivos de verdad

Cada texto es un archivo de `src/content`, en una carpeta por idioma. La vista de código lo enseña tal
cual, e Inicio y la vista sencilla enseñan ese mismo archivo convertido, como la vista previa de Markdown de un editor. Así no hay ningún texto repetido que pueda quedarse antiguo. Si un archivo no está traducido, se usa el de inglés.

El conversor es propio y solo entiende lo que usan estos archivos: títulos, listas, notas, negrita, enlaces, imágenes y partes que se despliegan. Una línea hecha solo de trozos de código se convierte en etiquetas, y una hecha solo de enlaces, en botones.

### El explorador y la terminal

Los dos leen el mismo sistema de archivos virtual, un objeto de JavaScript que se monta con los textos y la lista de proyectos. La terminal entiende `ls`, `cd`, `cat`, `open`, `whoami`, `lang`, `clear` y `help`, completa con el tabulador y recuerda las órdenes anteriores.

### Las demos

Los archivos `.web` abren la web del proyecto en un `iframe`, dentro de una pestaña.

### Idioma, tema y memoria

- **Idioma**: el de la dirección (`/ca`, `/es` o `/en`); si no, el que se haya elegido antes; si no, el del navegador; si no está disponible, inglés.
- **Lo que se guarda** en el navegador: el idioma, el tema, los avisos cerrados y el récord del juego.
- Cada página recuerda por dónde iba mientras no se recargue la web.
