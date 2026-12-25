**Català** · [Castellano](README.es.md)

# Portfolio d'Arnau Meseguer

El meu portfolio personal, publicat a [arnaumeseguer.com](https://arnaumeseguer.com/). Té forma
d'editor de codi, amb explorador d'arxius, pestanyes i una terminal funcional, qualsevol persona pot contactar amb mi.

## Què hi ha

Tot està en català, castellà i anglès.

- **Inici**: una sola pàgina amb la presentació, els projectes, qui sóc, l'experiència i la
  formació, les habilitats i el contacte.
- **Projectes**
  - **ERStorage**: gestor d'arxius al núvol, amb Spring Boot, Angular, PostgreSQL i Cloudflare R2.
  - **GitDocs**: escriu amb IA el README d'un repositori de GitHub, amb React, FastAPI, PostgreSQL,
    Groq i Gemini.
  - **Playmon**: plataforma de pel·lícules i sèries, projecte final de DAM fet entre tres companys,
    amb React, Flask, PostgreSQL i Stripe en mode de prova.
  - **Aquest portfoli**.
  - **Manteniment WordPress**: la meua primera feina freelance.
- **Demos**: ERStorage, GitDocs i Playmon s'obren i es fan servir dins del mateix portfoli.
- **CV** en PDF, per veure'l o baixar-lo.
- **Joc**: un "invaders".

## Com funciona

### Dos vistes del mateix contingut

- **Senzilla**: noms normals en lloc d'arxius, pàgines dissenyades i la terminal plegada. Cada visita
  comença aquí, l'elecció no es guarda.
- **De codi**: els arxius amb la seua extensió, el text tal com està escrit i numerat per línies, i
  finestres que es poden arrossegar.

En la vista senzilla, els apartats que ja són a Inici no obren cap pestanya: el menú porta a cada punt de la pàgina.

### Els textos són arxius de veritat

Cada text és un arxiu de `src/content`, en una carpeta per idioma. La vista de codi l'ensenya tal com
és, i Inici i la vista senzilla ensenyen aquell mateix arxiu convertit, com la vista prèvia de Markdown d'un editor. Així no hi ha cap text repetit que es pugui quedar antic. Si un arxiu no està traduït, es fa servir el de l'anglès.

El conversor és propi i només entén el que fan servir aquests arxius: títols, llistes, notes, negreta, enllaços, imatges i parts que es despleguen. Una línia feta només de trossos de codi es converteix en etiquetes, i una feta només d'enllaços, en botons.

### L'explorador i la terminal

Els dos llegeixen el mateix sistema d'arxius virtual, un objecte de JavaScript que es munta amb els textos i la llista de projectes. La terminal entén `ls`, `cd`, `cat`, `open`, `whoami`, `lang`, `clear` i `help`, completa amb el tabulador i recorda les ordres anteriors.

### Les demos

Els arxius `.web` obren la web del projecte en un `iframe`, dins d'una pestanya.

### Idioma, tema i memòria

- **Idioma**: el de l'adreça (`/ca`, `/es` o `/en`); si no, el que s'hagi triat abans; si no, el del navegador; si no està disponible, anglès.
- **El que es guarda** al navegador: l'idioma, el tema, els avisos tancats i el rècord del joc.
- Cada pàgina recorda per on anava mentre no es recarregui la web.
