# ERStorage

Un gestor de archivos personal en la nube: carpetas, subidas con progreso en directo, cuotas de espacio y una demo para invitados sin registro.

![ERStorage con carpetas y archivos, y el espacio que se ha usado](/projects/erstorage.jpg)

- Guardas tus archivos en internet, ordenados en carpetas, y los abres desde cualquier ordenador.
- Cada persona tiene su espacio privado, con un límite para que nunca se llene.
- Se puede probar sin cuenta: tienes un espacio para ti durante una hora, y después se borra.

<details>
<summary>Por dentro</summary>

`Angular` → `Spring Boot` → `PostgreSQL + Cloudflare R2`

- El espacio se comprueba y se reserva en una sola operación en la base de datos: dos subidas a la vez no pueden superar la cuota.
- Los archivos se descargan directamente de Cloudflare R2 con enlaces que caducan a los 5 minutos.
- Los tests de integración se ejecutan contra un PostgreSQL real, automatizados con GitHub Actions.

</details>

`Java 25` `Spring Boot` `Angular` `TypeScript` `PostgreSQL` `Docker`

[Abrir la demo](erstorage.web) [Código fuente](https://github.com/arnaumeseguer/ERStorage)

> El servidor se duerme cuando nadie lo usa: la primera visita puede tardar un par de minutos.
