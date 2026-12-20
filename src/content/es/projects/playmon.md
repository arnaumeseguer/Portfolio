# Playmon

Una plataforma de películas y series en streaming, hecha entre tres compañeros como proyecto final de DAM.

![Página de inicio de Playmon: una película destacada y filas de películas por género](/projects/playmon.jpg)

- Miras un catálogo de películas y series, buscas en él y ves vídeos en el navegador.
- Puedes elegir un plan de suscripción. El pago es simulado: no se cobra dinero de verdad.
- Hice un poco de todo, sobre todo lo que no se ve: las cuentas de los usuarios, los datos guardados y la conexión con el servicio de pago.

<details>
<summary>Mi parte: un poco de todo, sobre todo backend</summary>

`React` → `Flask` → `PostgreSQL + Stripe`

- Base de datos: diseño y mantenimiento de PostgreSQL, y migración de la API en Flask a SQLAlchemy.
- Integraciones con terceros: pagos de suscripciones simulados con el modo de prueba de Stripe, y almacenamiento en la nube para los avatares.
- Usuarios: registro, inicio de sesión con tokens y acceso según el rol, y el panel de administración que lo usa.

</details>

`Python` `Flask` `SQLAlchemy` `PostgreSQL` `Stripe` `React`

[Abrir la demo](playmon.web) [Código de la web](https://github.com/arnaumeseguer/Projecte-Playmon) [Código del servidor](https://github.com/arnaumeseguer/ProjectePlaymon_Server)

> Puedes mirar el catálogo sin cuenta. Para reproducir hay que crear una.
