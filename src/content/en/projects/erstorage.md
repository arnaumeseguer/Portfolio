# ERStorage

A personal cloud file manager: folders, uploads with live progress, storage quotas and a demo you can try without an account.

![ERStorage with folders and files, and how much space is used](/projects/erstorage.jpg)

- Keep your files on the internet, organised in folders, and open them from any computer.
- Each person has their own private space, with a limit so it never fills up.
- You can try it without an account: you get a space of your own for one hour, and then it’s deleted.

<details>
<summary>Under the hood</summary>

`Angular` → `Spring Boot` → `PostgreSQL + Cloudflare R2`

- Space is checked and reserved in a single database update, so parallel uploads can’t go over a quota.
- Files download straight from Cloudflare R2 through links that expire after 5 minutes.
- Integration tests run against a real PostgreSQL, automated with GitHub Actions.

</details>

`Java 25` `Spring Boot` `Angular` `TypeScript` `PostgreSQL` `Docker`

[Open live demo](erstorage.web) [Source code](https://github.com/arnaumeseguer/ERStorage)

> The server sleeps when nobody uses it, so the first visit can take a couple of minutes.
