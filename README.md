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
| Text on a page | that page's file (see below) |
| Colours and sizes | `css/style.css` |

If you change the phone number or email, also find and replace it in every `.html` file, because it is in each footer.

## The pages

| Address | File |
|---|---|
| / | `index.html` |
| /projects | `projects.html` (Ongoing / Completed projects, and Villa Projects) |
| /gallery | `gallery.html` (every photo of Mafaz, room by room) |
| /services | `services.html` |
| /plots | `plots.html` (Plots for Sale) |
| /process | `process.html` (How we work, and common questions) |
| /studio | `studio.html` |
| /contact | `contact.html` |
| wrong address | `404.html` |

The menu and footer are repeated in every page. If you add a page, add its link in each file.

## The moving logo

`js/logo.js` holds both animations: the sunrise that plays once per visit, and the moving logo in the header.
To switch the sunrise off, delete the short `sessionStorage.sunrise` script line in the head of each page.
To see it again while testing, open the site in a new tab.

## Adding a photo

1. Save it as `.webp` in `img/photos`, about 1600 px wide.
2. Add its name to a list in `js/data.js`.

The house in the opening section is a concept design, not a finished Meridian project. Keep its "Concept design" label.

## The old website

The previous React site is kept on the `old-site` branch of the GitHub repo.
