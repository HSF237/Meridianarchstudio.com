# Meridian Arch Studio website

Plain HTML, CSS and JavaScript. Nothing to install or build.

- **See it:** open `index.html`, or use Live Server in VS Code.
- **Put it online:** push to the `main` branch of HSF237/Meridianarchstudio.com. Vercel then updates meridianarchstudio.com by itself.

## Changing things

| What | Where |
|---|---|
| WhatsApp number, phone, email, map link | top of `js/data.js` |
| Photos in each project group | `projects` and `villas` in `js/data.js` |
| A plot is sold | change its `status` to `"sold"` in `js/data.js` |
| Text on the page | `index.html` |
| Colours and sizes | `css/style.css` |

If you change the phone number or email, also change it in `index.html`, so Google sees the same one.

## Adding a photo

1. Save it as `.webp` in `img/photos`, about 1600 px wide.
2. Add its name to a list in `js/data.js`.

The house in the opening section is a concept design, not a finished Meridian project. Keep its "Concept design" label.

## The old website

The previous React site is kept on the `old-site` branch of the GitHub repo.
