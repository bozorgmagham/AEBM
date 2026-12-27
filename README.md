# Personal webpage

Published with GitHub Pages from the `main` branch: https://bozorgmagham.github.io/AEBM/

| File | What it holds |
| --- | --- |
| `index.html` | All the text. Each `<section>` is one tab. |
| `style.css` | Colors, fonts and layout. |
| `tabs.js` | Builds the tab bar from the sections. No edits needed. |
| `assets/` | Banner photo and fonts. Put PDFs and images here too. |

## Changing the tabs

Everything happens in `index.html`:

- **Add:** copy a whole `<section>...</section>`, then change its `id`, `data-tab` and content.
- **Rename:** change `data-tab` and the `<h1>`.
- **Reorder:** move the sections up or down.
- **Remove:** delete the section.

To change the banner, add the new photo to `assets/` under a new file name and update the `<img>` in `index.html`. Reusing the old name makes browsers keep showing the old photo for a while.

After editing `style.css`, raise the number in `style.css?v=4` in `index.html` for the same reason.
