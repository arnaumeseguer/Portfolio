# GitDocs

Una aplicación web que escribe con IA el README de cualquier repositorio público de GitHub: pegas la dirección, eliges el estilo y tienes el Markdown listo para copiar.

![GitDocs con un README que ha escrito para el repositorio de este portfolio](/projects/gitdocs.jpg)

- Pegas la dirección de un repositorio público, y GitDocs lee sus archivos para escribir la documentación.
- Eliges la longitud, el tono, las secciones, una plantilla y uno de siete idiomas.
- Funciona sin cuenta: cada visitante puede hacer 5 README al día, y los que guardas se quedan en tu navegador.

<details>
<summary>Por dentro</summary>

`React` → `FastAPI` → `Groq / Gemini + PostgreSQL`

- Cada servicio de IA es una clase detrás de una interfaz común (patrón Strategy): para añadir otro solo hace falta una clase nueva. Si el elegido falla, el otro puede hacer el trabajo, si lo activas.
- El progreso llega al navegador con server-sent events, y si se corta la conexión, el README terminado se puede recuperar.
- El límite diario se cuenta sin guardar direcciones IP, y el prompt se construye en el servidor: la API solo sirve para escribir README.

</details>

`Python` `FastAPI` `React` `TypeScript` `PostgreSQL` `Vercel`

[Abrir la demo](gitdocs.web) [Código fuente](https://github.com/arnaumeseguer/GitDocs)

> Empezó como un proyecto de clase, y lo he rehecho con React. El primer borrador de su propio README lo escribió GitDocs.
