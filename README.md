# Shaharyar Ahmad, portfolio

Next.js 15 (App Router), React 19, TypeScript. Three.js and GSAP load on demand after the page hydrates.

## Run locally

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start
```

## Deploy on Vercel

1. Push this folder to a GitHub repository.
2. On vercel.com choose **Add New, Project**, import the repository. Vercel detects Next.js, so no settings need changing.
3. Press **Deploy**. Or from the terminal: `npx vercel --prod`.

After the first deploy, set your real domain in `app/layout.tsx` (`SITE` constant) so link previews use it.

## Where things live

| What | Where |
| --- | --- |
| Page sections | `components/sections/*.tsx` |
| Navbar, footer, WhatsApp widget, loader | `components/*.tsx` |
| Resume page | `app/resume/page.tsx` and `app/resume/resume.css` |
| Resume text (experience, skills, contact) | `lib/resume.ts` |
| Project case studies (modal content) | `lib/projects.json` |
| Animations and 3D background | `lib/script.js`, `lib/scene.js` |
| Styles | `app/globals.css` |
| Downloadable resume | `public/Shaharyar-Ahmad-Resume.pdf` |

## Updating the resume PDF

The PDF is a print of the `/resume` page. After editing `lib/resume.ts`, run the site, open `/resume`,
press **Print**, choose **Save as PDF** (paper A4, margins none, background graphics on) and save it over
`public/Shaharyar-Ahmad-Resume.pdf`.

## Adding a photo to the profile card

Put the image at `public/profile.jpg` and add this line to `app/globals.css`:

```css
:root { --pf-photo: url(/profile.jpg); }
```
"# shaharyar" 
