**Català** · [Castellano](README.es.md)

# Portfolio d'Arnau Meseguer

El meu portfolio personal, publicat a [arnaumeseguer.com](https://arnaumeseguer.com/). Té forma
d'editor de codi, amb explorador d'arxius, pestanyes i una terminal que funciona, però s'obre en una
vista senzilla perquè qualsevol persona hi trobi els meus projectes i com contactar amb mi.

## Què hi ha

Tot està en català, castellà i anglès.

- **Inici**: una sola pàgina amb la presentació, els projectes, qui sóc, l'experiència i la
  formació, les habilitats i el contacte.
- **Projectes**
  - **ERStorage**: gestor d'arxius al núvol, amb Spring Boot, Angular, PostgreSQL i Cloudflare R2.
    És el meu projecte principal.
  - **Playmon**: plataforma de pel·lícules i sèries, projecte final de DAM fet entre tres companys,
    amb React, Flask, PostgreSQL i Stripe en mode de prova.
  - **Este portfolio**.
  - **Manteniment WordPress**: la meua primera feina freelance.
- **Demos**: ERStorage i Playmon s'obren i es fan servir dins del portfolio mateix.
- **CV** en PDF, per veure'l o baixar-lo.
- **Joc**: un "invaders" on els enemics són paraules com `TODO`, `null` o `undefined`.

## Com funciona

### Dos vistes del mateix contingut

- **Senzilla**: noms normals en lloc d'arxius, pàgines dissenyades i la terminal plegada. Cada visita
  comença aquí, i per això l'elecció no es guarda.
- **De codi**: els arxius amb la seua extensió, el text tal com està escrit i numerat per línies, i
  finestres que es poden arrossegar.

En la vista senzilla, els apartats que ja són a Inici no obren cap pestanya: el menú porta a eixe
punt de la pàgina.

### Els textos són arxius de veritat

Cada text és un arxiu de `src/content`, en una carpeta per idioma. La vista de codi l'ensenya tal com
és, i Inici i la vista senzilla ensenyen eixe mateix arxiu convertit, com la vista prèvia de Markdown
d'un editor. Així no hi ha cap text repetit que es pugui quedar antic. Si un arxiu no està traduït, es
fa servir el de l'anglès.

El conversor és propi i només entén el que fan servir estos arxius: títols, llistes, notes, negreta,
enllaços, imatges i parts que es despleguen. Una línia feta només de trossos de codi es converteix en
etiquetes, i una feta només d'enllaços, en botons.

### L'explorador i la terminal

Els dos llegeixen el mateix sistema d'arxius virtual, un objecte de JavaScript que es munta amb els
textos i la llista de projectes. La terminal entén `ls`, `cd`, `cat`, `open`, `whoami`, `lang`, `clear`
i `help`, completa amb el tabulador i recorda les ordres anteriors.

A la vista de codi hi ha un script amagat: `ls` l'ensenya mig transparent i `./.toggle-theme.sh` canvia
el tema. La terminal només fa veure que l'executa; el canvi el fa la mateixa funció que el botó.

### Les demos

Els arxius `.web` obren la web del projecte en un `iframe`, dins d'una pestanya. L'API d'ERStorage està
en un servidor gratuït que s'adorm, i per això el portfolio el crida una vegada en carregar-se: quan
algú obre la demo, ja està despert o li falta poc.

### Idioma, tema i memòria

- **Idioma**: el que s'hagi triat abans; si no, el del navegador; si no està disponible, anglès.
- **Tema**: clar per defecte, o fosc. Tota la pàgina es fon de l'un a l'altre.
- **El que es guarda** al navegador: l'idioma, el tema, els avisos tancats i el rècord del joc.
- Cada pàgina recorda per on anava mentre no es recarregui la web.

### El fons

La quadrícula que es mou es dibuixa amb WebGL, a la targeta gràfica, perquè també vagi fluida en
pantalles de 144 Hz o més. Si no es pot fer servir, queda una quadrícula fixa feta amb CSS.

## Com està fet

| Part | Amb què |
| --- | --- |
| Interfície | React 18 i Tailwind CSS 3 |
| Compilació | Vite 5, amb pnpm |
| Icones | lucide-react |
| Lletra | Instrument Sans, i Fira Code per al codi i la terminal |
| Fons | WebGL, amb un shader propi |
| Joc | Canvas 2D |
| Publicació | Vercel, que publica cada canvi que arriba a `main` |

No té servidor ni base de dades propis: és una web estàtica. Tampoc fa servir cap llibreria per al Markdown,
les traduccions, la terminal, les finestres o el joc.

### On està cada cosa

| Lloc | Què hi ha |
| --- | --- |
| `src/content/` | Els textos, per idioma, i `skills.json` |
| `src/data/` | La llista de projectes, la primera pantalla, els textos dels botons i el sistema d'arxius virtual |
| `src/components/` | Les peces: explorador, pestanyes, terminal, finestres, Inici, navegador de demos, joc i fons |
| `src/utils/` | El conversor de Markdown, la memòria de la posició i la crida al servidor adormit |
| `src/i18n.jsx`, `src/theme.jsx`, `src/view.jsx` | L'idioma, el tema i la vista |
| `src/index.css` | Els colors de cada tema |
| `public/` | El CV, la icona, la imatge que surt en compartir l'enllaç i els arxius per als buscadors |
