# Portfolio

Interactive portfolio built with React, TypeScript, HTML, CSS, JavaScript, and Bootstrap (via Vite).
Features: light/dark theme, rotating role headline, filterable project cards with expandable details,
searchable skills, experience timeline.

## Run it

1. Install Node.js (LTS) from https://nodejs.org. Check with `node --version`.
2. In this folder: `npm install`
3. `npm run dev`, then open the address it prints (usually http://localhost:5173).
4. Edit `src/data.ts` to change any text. The page updates as you save.

## Make it yours

- **Your portrait:** the hero image is `public/me.png` (a transparent cutout of your 3D portrait). To change it, replace that file with another PNG that has a transparent background.
- **Door entrance:** `src/components/Entrance.tsx` and the `.entrance` rules in `src/App.css`. It plays once per visit, and is skipped for repeat loads and for visitors who prefer reduced motion. To turn it off, delete `<Entrance />` from `src/App.tsx`.

- **3D hero scene:** the animated bar chart and node network are in `src/components/DataScene3D.tsx` (React Three Fiber); the accent color is in `src/data.ts` under `scene`. It loads separately from the rest of the page, falls back to your initials if the browser has no WebGL, and stops animating for visitors who prefer reduced motion.

- **Interests:** open `src/data.ts`, find `hobbies`, and add 3 to 5 real ones, for example `{ name: "Hiking", note: "One sentence about it." }`. The Interests section appears automatically once the list has entries.
- **Why data and AI:** the three paragraphs under `why` are a draft. Rewrite them in your own words and keep every sentence true.

- In `src/data.ts`, add your GitHub link in `profile.github`.
- When a project is finished, set its `status` to `"Complete"` and add `github` (and `demo`) links.
- Never mark a project Complete until it is built and the code is public.

## Publish it (free)

Option A, Vercel: push to GitHub, sign in at vercel.com with GitHub, import the repo, accept the defaults.
Option B, GitHub Pages: `npm run build`, then publish the `dist/` folder (for example with the `gh-pages` package).

## Try next

Add a dark-mode-aware chart of your model results, a downloadable resume button (put the PDF in `public/`),
and a page for each project written in TypeScript with React Router.
