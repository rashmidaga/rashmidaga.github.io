# Rashmi Daga, personal website

A React + Vite site. The home page glides through sections (Work, Portfolio, Kind words, Contact); Play and About are their own pages.

## Run it

```
npm install     (first time only)
npm run dev     (opens a local dev server, usually http://localhost:5173)
npm run build   (production build into /dist)
```

## Edit your content

Almost everything lives in **`src/content.js`**. Edit, save, and the browser refreshes on its own while `npm run dev` is running.

### Your links
At the top of `src/content.js`, replace the `#` placeholders for `linkedin`, `medium`, and `substack` with your real URLs. Your email is set once there too.

### Work (career timeline)
`work.jobs` is your history, oldest first. Each job has a `period` (add dates like `'2019 – 2021'`) and a list of `milestones`.

### Portfolio
- `portfolio.live` are finished projects. Each has a plain `whatItDoes` line, a `tryUrl` (the live demo) and a `caseUrl` (the case study). Replace those `#` placeholders with real links and the "Try now" / "Case study" buttons will work.
- `portfolio.progress` are the greyed-out "currently building" cards with a non-clickable "In progress" tag. Rename or duplicate these as your real ones firm up.

### Recommendations
The three quotes come from your LinkedIn recommendations, lightly trimmed to fit (the `…` marks a cut). Edit the `recommendations` list to restore full text or add more.

### Play page
Four sub-sections, all editable in `play`:
- **Reading**: books as spines on shelves. Edit `reading.shelves` (Read / To read). The samples are placeholders, swap in your real books.
- **Travelling**: a pin board. Each pin in `travelling.pins` has an `x`/`y` position (percentages) and a `photos` array. Add photos as `{ img: '/photos/xyz.jpg' }` (drop the files in `public/photos`) and clicking the pin will play them like a little slideshow. Illustrated placeholders show until then.
- **The idea drawer**: sticky notes from `whatsNext.notes`. Add your own by editing the list.
- **Writing**: buttons to your Substack and Medium.

### About page
`about.story` is your story as postcards, oldest first. `about.contact` holds the email box and LinkedIn link.

### The "email box"
The little input on Contact and About opens the visitor's own email app with their note pre-filled to you. Nothing to set up, no backend, no cost.

## Deploy (free)
The site is static. `npm run build`, then drag the `dist` folder onto Netlify (app.netlify.com/drop), or connect the repo to Vercel/Netlify for automatic deploys.
