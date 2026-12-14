# Open Source Showcase

A small, responsive gallery for discovering open-source projects and browsing their original repositories. Each card links directly to the source and offers a GitHub fork shortcut; this site catalogs projects rather than copying their code.

## Run locally

Open `index.html` in a browser, or serve the folder with any static web server, for example:

```sh
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.

## Add a project

Edit the `projects` array in `app.js`. Each entry includes a title, owner, repository name, short description, category, language, tags, and a visual accent. Use the canonical `owner/repository` path so the source and fork links stay accurate. Keep descriptions concise and verify the source repository's license before redistributing any of its code or assets; this gallery only links to sources.

## Publish with GitHub Pages

In the repository settings, open **Pages**, select **Deploy from a branch**, choose `main` and `/ (root)`, and save. GitHub Pages will publish `index.html` and the supporting static assets.

## License

The gallery implementation is provided under the MIT License. Refer to each linked project's own license for its code and assets.