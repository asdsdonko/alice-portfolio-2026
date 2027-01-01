# Alice Dos Santos — Um Filme em Construção

Static, multilingual editorial portfolio in HTML, SVG, CSS and JavaScript. No framework, database, API secrets or public editor. This **Work Archive Edition** packages the latest locally reviewed preview, including the earlier refinements, artwork and AdLibs case studies, and the continuous Work page. It is not a fresh GitHub checkout; compare your latest changes before merging. No changes were pushed to GitHub.

## Update the existing GitHub repository safely

The ZIP contains the repository layout, including the existing `alice-portfolio-github-v8/` directory. **Do not nest an additional folder inside GitHub or start a new repository.** Keep the directory name because Vercel uses it.

1. Clone your existing repo if you haven't already:
   ```sh
   git clone https://github.com/asdsdonko/alice-portfolio-2026.git
   cd alice-portfolio-2026
   ```
2. If already cloned, run `git pull` and check `git status`. Keep or commit any uncommitted edits before continuing. Compare your current GitHub version with the extracted files and merge newer changes rather than overwriting them.
3. Extract the ZIP outside the repository. Copy the contents of the extracted `alice-portfolio-work-archive-edition/alice-portfolio-github-v8/` into the existing same-named folder. Review the diff before committing. On macOS, merge/copy individual files instead of replacing a folder that may contain newer work.
4. From inside the project folder, run `npm run build` and `npm run dev` (Node 20+). Open http://localhost:3000.
5. Use a review branch or a GitHub pull request if you'd like a Vercel preview before publishing:
   ```sh
   git switch -c work-archive-edition
   git add .
   git diff --cached --stat
   git commit -m "Update work archive and internship skills"
   git push -u origin work-archive-edition
   ```
   Open a pull request to main, inspect the preview, and merge only when satisfied. You can instead commit to main directly if you want immediate production deployment.
6. On Vercel: Framework Other; Root Directory `alice-portfolio-github-v8`; Build Command `npm run build`; Output Directory `dist`; Production Branch `main`. No environment variables. After the merge, check Deployments for the latest commit and Ready status. Don't redeploy an older snapshot. Hard refresh if your browser retains the old site.

## Local development

`npm run dev` serves the exact deployable `dist/` files, no install required. Refresh after saving. `npm run build` checks HTML links, JavaScript syntax, the public archive regression fixture, and verifies that mobile.css is linked on all pages.

## Map of the source

| File | What to change |
|---|---|
| dist/index.html | Opening composition, film-strip and chapter navigation |
| dist/about.html | About layout, biography fallback and interests |
| dist/script.js | EN/PT/IT biography (bio1, bio2), interests dialogs and core interactions |
| dist/work.html | One-page work archive: engineering, teaching, community, consulting, research, policy |
| dist/work-archive.js | Work archive translations, including internship descriptions and skill lists |
| dist/work-archive.css | Work archive editorial layouts and responsive styles |
| dist/cursor.css | Star cursor styles |
| dist/design.html | Published design and artwork listing |
| dist/project-*.html | Full case studies, diagrams, pictures and captions |
| dist/case-studies.js | Case-study text in three languages |
| dist/writing.html | Published writing archive and reader |
| dist/writing-posts.js | Published writing data |
| dist/inspiration.html | Source references, captions, visual montage |
| dist/edition2.js, dist/edition3.js, dist/edition4.js | Translations, page behavior |
| dist/style.css, dist/edition2.css through edition7.css | Original desktop and earlier styles
| dist/edition8.css | Continuous edition typography and cut-paper seams; all screens |
| dist/assets/fonts/ | Self-hosted open-license typefaces (with OFL license files) | |
| dist/mobile.css | Pocket edition, loaded before the AdLibs-specific sheet; all rules restricted to small screens |
| dist/assets/mobile-opening.svg | Mobile-specific opening title composition |
| dist/assets/ | Photos, SVG collages, project graphics |
| dist/assets/references/ | Historical art and cinema reference images |

### Editing text and languages

If an HTML element has `data-t="bio1"`, JavaScript replaces its text on load using the active language. Search the key in script.js or edition2–4.js; update the English, Portuguese and Italian values. Keep punctuation and quotes valid JavaScript. The About biography is in script.js, not edition3.js. The source HTML is the fallback when JS is unavailable.

The current personal-interest dialogs are in script.js; keep their translation keys. Removing public writing/design editors did not remove personal-interest or project-detail readers.

### Publish essays and film notes

Edit dist/writing-posts.js. Example (replace the example with your own work):

```js
window.alicePublishedWriting = [
  {
    id: "unique-title",
    title: "Your essay title",
    category: "essay", // essay, film or note
    language: "en",  // en, pt or it
    date: "2026-12-31",
    body: "First paragraph.\n\nSecond paragraph."
  }
];
```

Separate objects with commas. Use unique IDs. Readers can filter and open finished writing; there is no public draft editor. The published archive in the downloaded commit was empty. The update leaves the actual published data file unchanged.

**Existing local drafts:** no storage is cleared by this update. If you made drafts in the previous live site, export them before upgrading, or, on that same website/domain, use browser DevTools Console to read `localStorage.getItem("alice-writing-drafts-v1")` and `localStorage.getItem("alice-design-drafts")`. Save those results privately and move reviewed material into source files. Do not upload private drafts to GitHub. The new public pages never read or display either draft collection. Because the repository is public, anything committed (including earlier commits) may be publicly readable.

### Publish a design project or technical case study

1. Upload your finished project cover in dist/assets with a short lowercase filename.
2. Duplicate the existing `project-flo.html` as `project-your-name.html`.
3. Change the title, data-case-page attribute, cover art, headings, body sections, navigation and captions.
4. If this is a new project key without a case-studies.js entry, replace the empty data-case-* elements with your own literal text, and remove any data-t attributes copied from the old project unless you add corresponding translation keys. Remove the case-studies.js script from that new page if you don't need its automatic case summary.
5. Add a new article in dist/design.html inside the design-gallery, using the same structure as the FloToon article:
   ```html
   <article class="project-spread">
     <a class="visual-project" href="project-your-name.html" aria-label="Your project">
       <img class="project-art" src="assets/your-cover.jpg" alt="Describe the design">
     </a>
     <div class="project-info">
       <p class="project-meta">Medium · year</p>
       <h2>Your project</h2>
       <p>A brief description.</p>
       <a class="small-link" href="project-your-name.html" data-t="viewDetails">Details</a>
     </div>
   </article>
   ```
6. Include new pages in translations if desired. Copy the footer, language buttons, stylesheet order and navigation from an existing page. Commit the page and its assets together.

### Change a photograph without AI retouching

Upload a JPG/PNG/WebP to dist/assets. For regular HTML images, change the src. For CSS backgrounds, add overrides at the bottom of edition8.css (all screen sizes), or inside the appropriate max-width media query in mobile.css (phone only). Example:

```css
.poster .hero-photo {
  background-image: url("assets/alice-portrait.jpg");
  background-size: cover;
  background-position: 47% 36%;
  filter: grayscale(1) contrast(1.4) brightness(.95);
}
```

The film strip uses frame-1.jpg through frame-5.jpg; the café portrait is .writing-cover-cafe, About camera portrait is .personal-camera. For black and white, use grayscale(1); increase contrast with contrast(1.4); reduce brightness with brightness(.9). Change background-position to change the crop. A halftone layer uses a radial-gradient plus the image:

```css
.poster .hero-photo {
  background-image: radial-gradient(#231e2155 .8px, transparent 1.1px), url("assets/alice-portrait.jpg");
  background-size: 4px 4px, cover;
  background-position: 0 0, 47% 36%;
}
```

SVG collages (especially index-person.svg desert composition and cover-about.svg) embed their original JPEGs. Their photoPrint filter and nested viewBox control contrast and cropping without replacing source pixels. Adjust with VS Code or an SVG editor; preserve source dimensions and the rest of the collage. Do not apply monochrome to the full artwork if you want its colored shapes to remain colored.

## Pocket edition: edit mobile separately

mobile.css loads after edition8.css on all twelve pages. Every rule is limited to screen widths 760px and below, with additional rules below 380px. The earlier desktop sheets remain unchanged; edition8.css supplies the new cross-screen display typography and montage seams. The mobile opener uses dist/assets/mobile-opening.svg (letters, intersecting shapes, rings) over the existing genuine portrait; mobile navigation is integrated into five independently angled cut-paper entrances with extra stock beneath the original name plate, rather than regular rows. Edit that SVG if you want a different type composition on phones.

Find the page-specific block in mobile.css:
- Opening: .front-page .poster, .hero-photo, .hero-tag, navigation patches and film-strip.
- Work: .work-gallery and individual project art aspect ratios.
- Design: .design-gallery, title and visual project cards.
- About: .about-photo-set, .about-bio, .interest-roll.
- Writing: .writing-cover and .archive-*.
- Inspiration: .inspo-page, .scrap-spread, image captions.
- Case studies: .case-cover, .case-intro, .case-piece, .case-diagram.

Chrome: open the local URL, Inspect, then Command+Shift+M to toggle Device Mode. Try 320px, 390px, 430px, 760px, 768px and desktop. The computed Styles panel shows which selector wins; copy your changes into the file. Test all languages and the project links. Use min-height:44px for touch controls, object-fit:contain for artwork that must not be cropped, and background-position for a photo crop.

### Automated checks

`npm run build` is dependency-free and passed on this update. For an optional real-browser test:
```sh
npm install --no-save --package-lock=false playwright
npx playwright install chromium
npm run test:responsive
```
This starts a temporary local server and checks all twelve pages at six widths, includes a disposable test essay and local drafts to verify publishing isolation, tests language switching, and writes full-page screenshots in responsive-previews/ (gitignored). It doesn't change your content or GitHub. The execution environment used to create this ZIP lacked a working Chromium executable, so the real-browser test and screenshot review have not been completed here. The build verifies links, JavaScript syntax, public editing isolation, all eight asset hashes and dimensions, translation keys and a lightbox interaction fixture. The new browser test also checks the AdLibs lightbox and language controls. This is not a substitute for rendering. The browser test additionally checks opening navigation hit targets in all languages. Run it and review the Vercel preview before merging.

## Reference images

Historical reference images remain credited in the inspiration page (MoMA, Musée des Arts Décoratifs, Fondazione Bonotto, Museo Jumex, Film Forum and Criterion). Review all necessary image permissions and licensing before public publication; replace or link to originals where appropriate. Personal photos and published project details are in the source. No new personal photographs or external reference images were added; the eight supplied AdLibs PNGs are included unchanged.


## Continuous Edition — art direction and editing notes

The original name artwork, split-screen photos, photographic filters, desert picture, stock film frames, independent ink letters, references, language choices and page identities remain as approved. No AI retouching, upscaling, replacements, or changed source crops. The previous Continuous Edition art direction is retained. This AdLibs update changes only the yellow fill in the desert/About collage SVG, homepage tagline and montage proportions, and adds a Design listing and case study. The original published writing data remain byte-identical.

- **Typography:** Jost Bold (geometric modernist); Barlow Condensed Bold (elongated print headlines); Bodoni Moda Bold Italic (high-contrast Italian-style editorial lettering). Each is bundled locally with its SIL Open Font License. The large Alice/dos/santos SVG is untouched. Body copy is untouched. Change `--display-geo`, `--display-cond`, or `--display-italic` in edition8.css to try alternative pairings; search the per-title selectors to swap a single face. Avoid text shadows or cloned offset type.
- **Continuous montage:** the opening reel and interchapter film strip sit across angled seams. Their original images and perforations remain; the carrier uses existing teal, blue and berry inks. `--splice` controls overlap amount. The writing entrance has an angled leading edge; thick black divider borders are removed from secondary spreads, case studies and inspiration pages.
- **Mobile:** the appended Continuous Edition block in mobile.css is the easiest place to edit. `--opening-base` and `--opening-art` preserve the earlier mobile name and portrait dimensions. The added paper under the artwork allows the five navigation titles to cross independent axes without masking the portrait. Each has `--label-x` (horizontal offset), `--label-y` (vertical offset), `--label-w` (width), `--label-transform` and `--label-cut`. Keep actual links separated and test English, Portuguese and Italian. The added optical rim impressions are pointer-events:none and can be adjusted under the last mobile media block.
- **Other chapters on mobile:** colored asymmetric title rails; irregular image-to-copy seams in work/design; an interlocked contact sheet and biography; a diagonal writing archive and mixed editorial faces; angled inspiration notes and optical folds; case-study paper cuts. The source images and original photo framing rules were not rewritten. A few section seams and headings intentionally overlap the edge of the adjacent artwork.
- **Public/private:** no public publishing or draft editing interfaces. Publishing remains source-file editing only.
- **Animation:** existing title-motion endpoint and film development animation retained. New geometry is mostly static; existing motion remains under reduced-motion preferences.

### ZIP structure (important)

This archive has one uniquely named outer folder, `alice-portfolio-artwork-edition/`, containing `alice-portfolio-github-v8/`. Discard the outer folder when merging. It belongs **at the root of alice-portfolio-2026**, alongside the repository README, not inside another same-named folder. The deployable site is inside `alice-portfolio-github-v8/dist/`.

If GitHub's browser upload refuses directories, use GitHub Desktop (clone the existing repository, open its local folder in Finder, merge the extracted project's files, then review and commit) or the terminal commands above. Do not upload the ZIP itself or a nested wrapper folder. An optional pull request is the safest way to review Vercel's preview before publishing.


## AdLibs 2025 — editing the case study

- `dist/project-adlibs.html`: all sections, captions, image links and the future video area.
- `dist/adlibs.css`: warm paper/chocolate/burgundy palette, diagonal spreads, cover, gallery, and separate phone layouts in the max-width:760px block. These selectors are scoped to the new project or Design listing. Edit angle and grid placement independently for each figure.
- `dist/adlibs.js`: English, Brazilian Portuguese and Italian text; accessible image expansion. The original PNGs are available through regular links when JS is disabled.
- `dist/assets/adlibs/`: eight original PNGs. The gallery uses their real dimensions, no image filters or resampling; the cover and listing reuse portions of the imagery as collage. For future asset replacements update each image's width and height and the expected hash in `scripts/test-adlibs.mjs` (run `shasum -a 256 filename.png` on macOS).
- `dist/index.html` and `dist/script.js`: new tagline. `dist/edition8.css` and `dist/mobile.css`: final appended montage adjustments. `dist/assets/index-person.svg`: the About-side paper fill only, restored to yellow; its embedded desert photograph is untouched.

### Add the commercial (updated)
The latest GitHub snapshot does not contain the original video. The player now detects it automatically; no HTML changes are needed.

1. Export the original as an MP4 (H.264 video and AAC audio for browser compatibility).
2. Name it `commercial.mp4` and put it in `dist/assets/adlibs/`.
3. Commit that single file to GitHub. Verify the Vercel preview plays with sound, supports seeking, and fits the phone screen. Avoid autoplay.
4. If using GitHub's browser uploader, its per-file limit is 25 MiB; GitHub Desktop can handle larger files up to GitHub's normal 100 MiB limit. For bigger video, compress or use your own authorized video hosting and adjust the path in commercial-video.js.

Until the file is available, the translated placeholder stays visible. No fabricated or substitute commercial is included.

## Artwork collection (2022–2026)

The Design listing now links to `dist/project-artwork.html` rather than the FloToon Network entry. FloToon remains on Selected Work, with its existing project file; the AdLibs case study and the rest of the existing site are unchanged.

- `dist/project-artwork.html`: individual artwork sections, artwork images, captions, five fishbowl stages, three lake stages.
- `dist/artwork.js`: English, Portuguese and Italian text. Keep the `data-t` key in the HTML and edit its matching translations here.
- `dist/artwork.css`: art-directed cover, continuous spreads, film-frame process sequences and independent layouts below 760px.
- `dist/assets/artwork/*.png`: full-size lossless crops of all twelve photographs. The canvas images were straightened and cropped geometrically to remove much of the background without generating or retouching pixels. The Joe paper edges and tiny areas of fingers remain in a few photographs to avoid cutting away artwork. The smaller WebP versions in `previews/` are for faster initial loading, while each image link expands its full-size PNG in the shared existing image viewer.
- To add art, add a full-size image plus a lightweight matching preview, duplicate a figure in the HTML, specify image width and height, update caption translations if needed, and add a matching entry to the artwork test. Run `npm run build` then preview on both desktop and phone.

The new collection was built from the previous delivered AdLibs ZIP, not a fresh live GitHub checkout. If there have been independent changes in GitHub, merge these files rather than overwriting them. The build checks all twelve image links, dimensions, translations, scripts, and absence of public editors. The optional responsive browser test also covers the image viewer on the new page.


## Refinements edition — January 1, 2027
Source: latest GitHub main snapshot d877c6e5617e73b670c72268fb7efab9b8fcc82e. No live changes were made. Unzip the outer folder `alice-portfolio-chromatic-edition`; its inner `alice-portfolio-github-v8` matches the existing repository folder. Do not nest it inside another v8 folder.

- A losslessly rotated copy of the merchandise artwork is displayed in landscape; the original still exists.
- The lake painting is centered on an eight-column desktop spread (roughly 57–58% viewport), six columns on mobile. Full-size expansion remains intact.
- Native commercial video player detects `dist/assets/adlibs/commercial.mp4`; local preview server supports HTTP byte ranges for seeking.
- Build now tests layout ratios and simulated video availability and load failures; responsive browser suite includes merchandise orientation, lake sizing and expansion, and commercial playback if a file exists.
- Real-browser test attempted here but Chromium's executable is absent. Static tests are not a substitute for visual review. To run on your Mac: `npm install --no-save playwright`, `npx playwright install chromium`, then `npm run test:responsive`.

For a small update rather than re-uploading everything, copy the changed files listed in the ZIP's outer UPDATE-INSTRUCTIONS.txt into the identically named paths in your existing checkout. Keep your other files.


## Eucalyptus edition
- Homepage mustard-yellow About Me plate and all other homepage assets are unchanged.
- Standalone About page has a scoped `dist/about.css` stylesheet (loaded after mobile.css). Its existing cover SVG has new vector ink colors; its embedded photographs, filters, crop coordinates and layout remain identical.
- Fishbowl process photos now come first in chronological order, with the complete painting presented as a separate reveal afterward. The artwork cover uses a progress photograph instead of revealing the final state early.
- To adjust About colors, edit the five `--about-*` color variables in about.css; the vector cover has its own fill and stroke colors in assets/cover-about.svg.
- The build verifies the new palette, unchanged yellow homepage, and fishbowl reading/layout order. Full visual tests still require a working browser.


## Primary edition
- Yellow ink is added to the opening artwork only: an optical ellipse on desktop and yellow arcs around the blue disc on desktop and mobile. All lower homepage sections and their artwork remain unchanged.
- The About chapter uses oxblood burgundy with dusty rose, cream and deep blue. The windblown portrait uses a stronger neutral monochrome tone curve; its original embedded pixels and crop have not changed.
- Lake and reflections has three equal-sized frames in one filmstrip, desktop and mobile, all individually expandable. No separate final-image feature.
- The navigation concept is intentionally unchanged pending creative direction. Build checks passed; live browser rendering still requires a working browser.


## Chromatic edition
- About Me now uses ultramarine blue, warm yellow and restrained dusty pink. The original printed portrait filter is restored with a small contrast adjustment, avoiding harsh blacks and keeping detailed midtones. No embedded photographic bytes or crop geometry were changed.
- The desert composition restores the earlier burgundy field with a blue disc in place of its large yellow field. The photograph itself retains the exact high-contrast monochrome filter, letterforms and crop. The opening title screen and other homepage sections are unchanged.
- The build checks these scoped edits. Browser rendering has not been verified.

## Work Archive Edition updates

- One continuous Work page with AWS internships, section leading, residential work, Dialekt tutoring, M1 Finance consulting, ambulance research, cultural survival, Lost in Translation and AI policy memo.
- AWS descriptions and skills are visible without an illustration or expandable panel. M1 also has a concise skills line.
- Teaching and community screenshots are supporting material, linked to the original images; research charts and policy memo excerpt have modest viewing sizes.
- To edit the displayed copy, change the fallback in dist/work.html and the corresponding en, pt and it keys in dist/work-archive.js. The work page CSS is scoped to .work-archive; mobile overrides appear at the bottom.
- The star cursor is controlled in dist/cursor.css.
- Static build and desktop preview verified; the new internship mobile layout is responsive by CSS but was not visually tested at every size.
