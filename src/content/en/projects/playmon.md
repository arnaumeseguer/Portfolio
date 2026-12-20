# Playmon

A streaming platform for films and series, built by a team of three as our DAM final project.

![Playmon home page: a featured film and rows of films by genre](/projects/playmon.jpg)

- Browse a catalogue of films and series, search in it and watch videos in the browser.
- You can choose a subscription plan. The payment is simulated: no real money is charged.
- I worked on a bit of everything, mostly on what you don’t see: user accounts, stored data and the connection with the payment service.

<details>
<summary>My part: a bit of everything, mostly backend</summary>

`React` → `Flask` → `PostgreSQL + Stripe`

- Database: designing and maintaining PostgreSQL, and moving the Flask API to SQLAlchemy.
- Third-party integrations: subscription payments simulated with Stripe’s test mode, and cloud storage for avatars.
- Accounts: sign-up, login with tokens and access by user role, plus the admin dashboard that uses them.

</details>

`Python` `Flask` `SQLAlchemy` `PostgreSQL` `Stripe` `React`

[Open live demo](playmon.web) [Website code](https://github.com/arnaumeseguer/Projecte-Playmon) [Server code](https://github.com/arnaumeseguer/ProjectePlaymon_Server)

> You can browse the catalogue without an account. To play something, you need to create one.
