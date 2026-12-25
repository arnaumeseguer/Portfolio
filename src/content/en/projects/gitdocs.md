# GitDocs

A web app that writes the README of any public GitHub repository with AI: paste its address, choose the style and get the Markdown ready to copy.

![GitDocs showing a README it wrote for this portfolio’s repository](/projects/gitdocs.jpg)

- Paste the address of a public repository, and GitDocs reads its files to write the documentation.
- You choose the length, the tone, the sections, a template and one of seven languages.
- It works without an account: each visitor can write 5 READMEs a day, and the ones you save stay in your browser.

<details>
<summary>Under the hood</summary>

`React` → `FastAPI` → `Groq / Gemini + PostgreSQL`

- Each AI service is a class behind a common interface (Strategy pattern), so supporting another one takes a single new class. If the chosen one fails, the other can take over, if you turn that on.
- Progress reaches the browser as server-sent events, and if the connection drops, the finished README can still be recovered.
- The daily limit is counted without storing IP addresses, and the prompt is built on the server, so the API can only be used to write READMEs.

</details>

`Python` `FastAPI` `React` `TypeScript` `PostgreSQL` `Vercel`

[Open live demo](gitdocs.web) [Source code](https://github.com/arnaumeseguer/GitDocs)

> It started as a class project, and I rebuilt it with React. The first draft of its own README was written by GitDocs.
