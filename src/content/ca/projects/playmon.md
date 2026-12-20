# Playmon

Una plataforma de pel·lícules i sèries en streaming, feta entre tres companys com a projecte final de DAM.

![Pàgina d'inici de Playmon: una pel·lícula destacada i files de pel·lícules per gènere](/projects/playmon.jpg)

- Mires un catàleg de pel·lícules i sèries, hi busques i veus vídeos al navegador.
- Pots triar un pla de subscripció. El pagament és simulat: no es cobren diners de veritat.
- Hi vaig fer una mica de tot, sobretot allò que no es veu: els comptes dels usuaris, les dades guardades i la connexió amb el servei de pagament.

<details>
<summary>La meua part: una mica de tot, sobretot backend</summary>

`React` → `Flask` → `PostgreSQL + Stripe`

- Base de dades: disseny i manteniment de PostgreSQL, i migració de l'API en Flask a SQLAlchemy.
- Integracions amb tercers: pagaments de subscripcions simulats amb el mode de prova de Stripe, i emmagatzematge al núvol per als avatars.
- Usuaris: registre, inici de sessió amb tokens i accés segons el rol, i el panell d'administració que ho fa servir.

</details>

`Python` `Flask` `SQLAlchemy` `PostgreSQL` `Stripe` `React`

[Obre la demo](playmon.web) [Codi de la web](https://github.com/arnaumeseguer/Projecte-Playmon) [Codi del servidor](https://github.com/arnaumeseguer/ProjectePlaymon_Server)

> Pots mirar el catàleg sense compte. Per reproduir cal crear-ne un.
