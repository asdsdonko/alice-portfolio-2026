# Alice Dos Santos — Um Filme em Construção

A static, multilingual editorial portfolio with HTML, SVG, CSS and plain JavaScript. No frameworks, database, or API secrets are required. It can be edited in any text editor and deployed on Vercel.

## Run locally
Requires Node 20 or later. Run `npm run dev` and open http://localhost:3000. Run `npm run build` to validate the static source.

## Edit your portfolio
- `dist/index.html`: opening composition and index.
- `dist/work.html`, `dist/design.html`: project listings.
- `dist/project-flo.html`, `dist/project-ambulance.html`, `dist/project-culture.html`, `dist/project-aws.html`: full case studies. Add sections, images and captions here. Add a new project by copying a project page, changing identifiers and linking it in your listing.
- `dist/case-studies.js`: EN/PT/IT project section text. The shared case overview comes from `dist/script.js` and `dist/edition2.js`.
- `dist/writing-posts.js`: published writing. Add a new reviewed draft using the documented object format. Design and writing drafts created in the browser are only stored locally in that browser; move approved work into source files to publish it.
- `dist/about.html` and `dist/inspiration.html`: personal and visual-reference pages; translated copy is in `dist/edition3.js`.
- `dist/edition5.css`: ink palette, cutouts, duotones, and motion.
- `dist/edition6.css`: inspiration scrapbook and credited photographic reference collages.
- `dist/edition7.css`: latest intersecting typographic shapes. The desert photo treatment and composition are in `dist/assets/index-person.svg`; the About cover is in `dist/assets/cover-about.svg`. The SVG photo contrast curve is editable inside the photoPrint filter, without changing source pixels.
- `dist/assets/`: photo composites, source-reference images and design graphics. Original personal photos retain their original resolution and have ordinary color/contrast/crop treatments rather than generative retouching. SVGs embed the source photos because standalone SVGs can't reliably load an external image when used as an img. To replace them, use a new SVG with an embedded image at original resolution, or use an ordinary image and CSS crop/filter.

## GitHub and Vercel
This source is ready to commit to your own **private** GitHub repository. Unzip the archive, open a terminal inside it and run:

```sh
git init -b main
git add .
git commit -m "Initial portfolio source"
gh auth login
gh repo create alice-portfolio --private --source=. --push
```

Alternatively, create an empty private GitHub repo through github.com, then set the remote with the URL GitHub gives you and push main. Import that repo into Vercel. The supplied vercel.json sets the build command to npm run build and the output directory to dist. Use the Other framework preset, select the repository root, set Build Command to `npm run build`, Output Directory to `dist`, and leave environment variables empty. Deploy. Every subsequent push to main will trigger a new production deployment. A private GitHub repository keeps the source private, not necessarily the deployed website; review the Vercel deployment access settings before publishing. The existing ChatGPT Site uses a separate hosting workflow.

## Reference images
Original reference images are sourced and credited on the inspiration page (MoMA, Musée des Arts Décoratifs, Fondazione Bonotto, Museo Jumex, Film Forum and Criterion). They are included for contextual commentary, not as portfolio work or implied endorsements. Before making the site public on Vercel, review image permissions and any necessary licensing; replace or link to originals where appropriate. Personal images and project details are included in the source, so review them before publishing.
