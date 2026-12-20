# ERStorage

Un gestor d'arxius personal al núvol: carpetes, pujades amb progrés en directe, quotes d'espai i una demo per a convidats sense registre.

![ERStorage amb carpetes i arxius, i l'espai que s'ha fet servir](/projects/erstorage.jpg)

- Guardes els teus arxius a internet, ordenats en carpetes, i els obres des de qualsevol ordinador.
- Cada persona té el seu espai privat, amb un límit perquè no s’ompli mai.
- Es pot provar sense compte: tens un espai per a tu durant una hora, i després s’esborra.

<details>
<summary>Per dins</summary>

`Angular` → `Spring Boot` → `PostgreSQL + Cloudflare R2`

- L'espai es comprova i es reserva en una sola operació a la base de dades: dos pujades alhora no poden passar de la quota.
- Els arxius es baixen directament de Cloudflare R2 amb enllaços que caduquen als 5 minuts.
- Els tests d'integració s'executen contra un PostgreSQL real, automatitzats amb GitHub Actions.

</details>

`Java 25` `Spring Boot` `Angular` `TypeScript` `PostgreSQL` `Docker`

[Obre la demo](erstorage.web) [Codi font](https://github.com/arnaumeseguer/ERStorage)

> El servidor s'adorm quan no l'utilitza ningú: la primera visita pot tardar un parell de minuts.
