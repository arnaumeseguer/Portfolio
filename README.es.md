[Català](README.md) · **Castellano**

# Portfolio de Arnau Meseguer

Mi portfolio personal, publicado en [arnaumeseguer.com](https://arnaumeseguer.com/). Tiene forma de
editor de código, con explorador de archivos, pestañas y una terminal que funciona, pero se abre en una
vista sencilla para que cualquiera encuentre mis proyectos y cómo contactar conmigo.

## Qué hay

Todo está en inglés, catalán y castellano.

- **Inicio**: una sola página con la presentación, los proyectos, quién soy, la experiencia y la
  formación, las habilidades y el contacto.
- **Proyectos**
  - **ERStorage**: gestor de archivos en la nube, con Spring Boot, Angular, PostgreSQL y Cloudflare R2.
    Es mi proyecto principal.
  - **Playmon**: plataforma de películas y series, proyecto final de DAM hecho entre tres compañeros,
    con React, Flask, PostgreSQL y Stripe en modo de prueba.
  - **Este portfolio**.
  - **Mantenimiento WordPress**: mi primer trabajo freelance.
- **Demos**: ERStorage y Playmon se abren y se usan dentro del propio portfolio.
- **CV** en PDF, para verlo o descargarlo.
- **Juego**: un "invaders" donde los enemigos son palabras como `TODO`, `null` o `undefined`.

## Cómo funciona

### Dos vistas del mismo contenido

- **Sencilla**: nombres normales en vez de archivos, páginas diseñadas y la terminal plegada. Cada
  visita empieza aquí, y por eso la elección no se guarda.
- **De código**: los archivos con su extensión, el texto tal como está escrito y con las líneas
  numeradas, y ventanas que se pueden arrastrar.

En la vista sencilla, los apartados que ya están en Inicio no abren una pestaña: el menú lleva a ese
punto de la página.

### Los textos son archivos de verdad

Cada texto es un archivo de `src/content`, en una carpeta por idioma. La vista de código lo enseña tal
cual, e Inicio y la vista sencilla enseñan ese mismo archivo convertido, como la vista previa de
Markdown de un editor. Así no hay ningún texto repetido que pueda quedarse antiguo. Si un archivo no
está traducido, se usa el de inglés.

El conversor es propio y solo entiende lo que usan estos archivos: títulos, listas, notas, negrita,
enlaces, imágenes y partes que se despliegan. Una línea hecha solo de trozos de código se convierte en
etiquetas, y una hecha solo de enlaces, en botones.

### El explorador y la terminal

Los dos leen el mismo sistema de archivos virtual, un objeto de JavaScript que se monta con los textos y
la lista de proyectos. La terminal entiende `ls`, `cd`, `cat`, `open`, `whoami`, `lang`, `clear` y
`help`, completa con el tabulador y recuerda las órdenes anteriores.

En la vista de código hay un script oculto: `ls` lo enseña medio transparente y `./.toggle-theme.sh`
cambia el tema. La terminal solo hace ver que lo ejecuta; el cambio lo hace la misma función que el
botón.

### Las demos

Los archivos `.web` abren la web del proyecto en un `iframe`, dentro de una pestaña. La API de ERStorage
está en un servidor gratuito que se duerme, y por eso el portfolio la llama una vez al cargarse: cuando
alguien abre la demo, ya está despierta o le falta poco.

### Idioma, tema y memoria

- **Idioma**: el que se haya elegido antes; si no, el del navegador; si no está disponible, inglés.
- **Tema**: oscuro por defecto, o claro. Toda la página se funde de uno a otro.
- **Lo que se guarda** en el navegador: el idioma, el tema, los avisos cerrados y el récord del juego.
- Cada página recuerda por dónde iba mientras no se recargue la web.

### El fondo

La cuadrícula que se mueve se dibuja con WebGL, en la tarjeta gráfica, para que también vaya fluida en
pantallas de 144 Hz o más. Si no se puede usar, queda una cuadrícula fija hecha con CSS.

## Cómo está hecho

| Parte | Con qué |
| --- | --- |
| Interfaz | React 18 y Tailwind CSS 3 |
| Compilación | Vite 5, con pnpm |
| Iconos | lucide-react |
| Letra | Instrument Sans, y Fira Code para el código y la terminal |
| Fondo | WebGL, con un shader propio |
| Juego | Canvas 2D |
| Publicación | Vercel, que publica cada cambio que llega a `main` |

No tiene servidor ni base de datos propios: es una web estática. Tampoco usa ninguna librería para el
Markdown, las traducciones, la terminal, las ventanas o el juego.

### Dónde está cada cosa

| Sitio | Qué hay |
| --- | --- |
| `src/content/` | Los textos, por idioma, y `skills.json` |
| `src/data/` | La lista de proyectos, la primera pantalla, los textos de los botones y el sistema de archivos virtual |
| `src/components/` | Las piezas: explorador, pestañas, terminal, ventanas, Inicio, navegador de demos, juego y fondo |
| `src/utils/` | El conversor de Markdown, la memoria de la posición y la llamada al servidor dormido |
| `src/i18n.jsx`, `src/theme.jsx`, `src/view.jsx` | El idioma, el tema y la vista |
| `src/index.css` | Los colores de cada tema |
| `public/` | El CV, el icono, la imagen que sale al compartir el enlace y los archivos para los buscadores |
