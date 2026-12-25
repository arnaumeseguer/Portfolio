# GitDocs

Una aplicació web que escriu amb IA el README de qualsevol repositori públic de GitHub: enganxes l'adreça, tries l'estil i tens el Markdown a punt per copiar.

![GitDocs amb un README que ha escrit per al repositori d'aquest portfoli](/projects/gitdocs.jpg)

- Enganxes l'adreça d'un repositori públic, i GitDocs en llegeix els arxius per escriure'n la documentació.
- Tries la llargada, el to, les seccions, una plantilla i un de set idiomes.
- Funciona sense compte: cada visitant pot fer 5 README al dia, i els que guardes queden al teu navegador.

<details>
<summary>Per dins</summary>

`React` → `FastAPI` → `Groq / Gemini + PostgreSQL`

- Cada servei d'IA és una classe darrere d'una interfície comuna (patró Strategy): per afegir-ne un altre només cal una classe nova. Si el triat falla, l'altre en pot fer la feina, si ho actives.
- El progrés arriba al navegador amb server-sent events, i si es talla la connexió, el README acabat es pot recuperar.
- El límit diari es compta sense guardar adreces IP, i el prompt es construeix al servidor: l'API només serveix per escriure README.

</details>

`Python` `FastAPI` `React` `TypeScript` `PostgreSQL` `Vercel`

[Obre la demo](gitdocs.web) [Codi font](https://github.com/arnaumeseguer/GitDocs)

> Va començar com un projecte de classe, i l'he refet amb React. El primer esborrany del seu propi README el va escriure GitDocs.
