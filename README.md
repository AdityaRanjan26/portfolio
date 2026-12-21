# Aditya XP

The portfolio of **Aditya Ranjan**, AI/ML Engineer & Builder. *I build AI systems that ship.*

Walk into a sunlit 3D bedroom, click the old computer, and the camera pushes in to the monitor where a voxel, XP-style desktop is running. The résumé, projects, contact form, guestbook and a handful of original games all live in windows on that desktop.

- **Room:** `/` and `/room` (the 3D bedroom, then the desktop on the CRT). A plain visit to `/` goes to `/room`; `/?desktop` opens the desktop on its own.
- **Desktop only:** `/?desktop`
- **Plain version** (no WebGL, no JavaScript, screen readers): `/static`

> **Credit.** Design and 3D desktop concept inspired by [Kayzee XP](https://github.com/lefotugrapher/kayzee-xp) by Kshitiz Mittal, used with the author's permission. The code, structure and visual design come from that project; all personal content (text, résumé, projects, photos, artwork, music) has been replaced. See [CREDITS.md](CREDITS.md).

## What is in it

**The room**
- A pre-rendered Blender (Cycles) room you can move through: click the computer and a 48-frame push-in carries you to the monitor.
- The live desktop runs on the monitor glass.
- Things to click: posters and desk sketches open full size, the ID card on the monitor opens the résumé, the lamp switches off, the floppy marked CV.DOC downloads the résumé, and about two dozen other objects answer back.
- "In a hurry?" panel for recruiters: summary, résumé download, email, LinkedIn, GitHub and the top projects. No booting required.
- Personal links (`/hi/<company>`): the sticky note on the monitor greets that company by name (made in the admin page).

**The desktop**
- XP-style shell: boot, login, Start menu, taskbar, draggable windows with soft 3D shadows, voxel icons over a grass hill.
- **My Resume**: the résumé as an A4 page (education, experience, projects, skills, credentials) with **Download** (the PDF) and Print.
- **My Projects** and **Aditya Explorer**: the four projects. A project with a live URL opens it in the browser window; one without shows an in-window case page. Link buttons (GitHub, demo) appear only once a real URL is set.
- **About Me**, **Contact Me** (mail form, falls back to the visitor's email app), Notepad, Paint, Recycle Bin.
- **My Music**: plays the Spotify album or playlist set in `settings.spotifyPlaylist`; the radio in the room plays its 30-second previews. With nothing set it says "Playlist coming soon".
- Seven original games: Mines, Solitaire, Pinball, Grass Snake, Inbox Zero, Reversi, Headline Rush.
- Guestbook (starts empty), a Run box with a few secret commands (`help`), time of day (day / sunset / night).
- Admin page (`/admin`): projects, recruiter links, guestbook approval, visit log.

## Where the content lives

| What | File |
|---|---|
| Name, role, bio, email, LinkedIn, GitHub, playlist, the four projects | `data/site.json` (also editable in `/admin` once Blob is connected) |
| Résumé text, highlights, skills, credentials | `lib/resume-data.js` |
| Downloadable résumé | `assets/Aditya-Ranjan-Resume.pdf` (a stand-in printed from the on-screen résumé: **replace it with the real PDF**) |
| Plain fallback page | `static.html` |
| Room wall art (posters, desk sketches, notebook covers) | `blender/make_art.py` writes `blender/tex/*.png` and `room/art/*.jpg` |
| Page title, meta, Open Graph | `index.html`, `room/index.html`, `og.png`, `room/og.jpg` |

**TODO: project links.** Each project in `data/site.json` has `"url"` (a page to open inside the browser window) and `"links": { "github": "", "demo": "" }`. Fill in real URLs and the buttons appear; empty ones stay hidden.

Music: `settings.spotifyPlaylist` in `data/site.json` (or the admin page) takes any Spotify playlist or album link. It is set to the album *AUJLA SZN 1* for now.

## Run it locally

```bash
cp .env.example .env.local   # optional: fill in what you want to test
node dev/server.mjs          # http://127.0.0.1:7500  (room at /room, admin at /admin)
```

No install step for the front end (three.js r187 loads from jsDelivr through an import map). Without `ADMIN_PASSWORD` the dev server makes up a one-off admin password and prints it in the terminal. Without `BLOB_READ_WRITE_TOKEN` it reads and writes `data/site.json` and `dev/.data/*.json` on disk. `DEV_NO_DEFAULTS=1` skips the made-up password, to see the site exactly as a deployment with no environment variables.

Useful query flags: `/?desktop` skips boot and login, `/?open=resume` (or `projects`, `about`, `contact`, `snake` ...) opens a window directly, `/?open=project:avaran` opens one project.

## Environment variables

Copy [`.env.example`](.env.example). None are needed for the portfolio itself to load: every static window works without them.

| Variable | Needed for | Without it |
|---|---|---|
| `ADMIN_PASSWORD` | logging in to `/admin` | the admin page says it is not configured |
| `SESSION_SECRET` | signing the admin session cookie, hashing visitor ids. Use a long random string: `openssl rand -hex 32` | admin login is disabled |
| `BLOB_READ_WRITE_TOKEN` | saving: admin edits, guestbook entries, visit logs, recruiter links | the site reads `data/site.json`; guestbook, visits and admin saves answer "unavailable" (HTTP 503) instead of failing |
| `BLOB_ACCESS` (optional) | `public` if the Blob store is public-only | private blobs, with an automatic fallback |
| `RESEND_API_KEY`, `CONTACT_TO`, `CONTACT_FROM` (optional) | delivering the contact form by email through Resend | the Mail window opens the visitor's own email app with the message filled in |
| `SPOTIFY_CLIENT_ID`, `SPOTIFY_CLIENT_SECRET` (optional) | richer track lists in the music window | the official Spotify embed is used |

Never commit real values. `.env*` files are git-ignored except `.env.example`.

## Deploy to Vercel

This repository is already connected to the Vercel project behind **https://portfolio-sooty-chi-78.vercel.app** (the link on the résumé), which deploys `main`. The site sits at the repository root, so the project needs no special settings: Root Directory `./`, Framework preset **Other** (`vercel.json` sets `"framework": null`), no build command, no output directory.

For a fresh project:

1. Push this repository to GitHub.
2. In Vercel: **Add New… → Project → Import** the repository. Keep the Root Directory at the repository root and the Framework preset at **Other**.
3. Leave the build and output settings empty (the site is static files plus the functions in `api/`).
4. **Storage → Blob → Create** a store and **Connect** it to the project. This adds `BLOB_READ_WRITE_TOKEN`.
5. **Settings → Environment Variables**: add `ADMIN_PASSWORD` and `SESSION_SECRET` (and any optional ones from the table above) for Production, Preview and Development.
6. **Deploy.** Then open `/admin`, log in, and check the projects. The first save copies `data/site.json` into Blob.
7. On a different domain, change `https://portfolio-sooty-chi-78.vercel.app` in `index.html`, `room/index.html`, `sitemap.xml` and `robots.txt` (social previews need absolute URLs).

`.vercelignore` keeps `docs/`, `blender/`, `dev/` and the Markdown files out of the deployment.

## How the room works

The room is not lit in the browser. Blender renders it from two viewpoints: the chair (`projA`) and a close-up in front of the monitor (`projB`). In the browser those two pictures are projected back onto the real room geometry (a Draco mesh), so the camera can drift and parallax is real while every pixel is still a Cycles pixel.

The move from the chair to the monitor is a rendered 48-frame film played behind the live layers (screen, handwritten notes, fairy-light glow, dust in the sunbeam). The page moves its own camera along the identical path, so those layers stay in register with the film.

Blender was not available when the content was swapped, so the new wall art, the ID card, the monitor badge, the CRT screen and the visible book spines were painted into the existing renders and every film frame by `blender/repaint_renders.py` (exact camera maths, light carried over from the old pixels). Re-rendering in Blender gives a cleaner result: see [docs/FOLLOWUPS.md](docs/FOLLOWUPS.md).

## Layout

```
index.html, main.js, world.js, shell.js, wm.js   XP desktop (three.js r187, plain ES modules, no bundler)
apps/          one module per window: resume, projects, music, games, guestbook ...
room/          the room page: room.js, renders, mesh, push-in films, artwork
api/           serverless functions (site data, contact, Spotify, links, guestbook, visits, admin)
admin/         admin page
data/          site.json: profile, projects, playlist
assets/        the downloadable résumé
static.html    the plain fallback
dev/server.mjs local dev server (not deployed)
blender/       Blender build scripts (headless, Python), textures, make_art.py, repaint_renders.py (not deployed)
docs/          REPLACE_CHECKLIST.md, FOLLOWUPS.md, screenshots (not deployed)
```

## Rebuilding the room

Needs Blender 5.x. The scene is fully procedural: no `.blend` file is required.

```bash
python3 blender/make_art.py                                 # wall art textures
cd blender
python3 gen3.py                                             # assembles build_room3.py
BLENDER=/path/to/blender
$BLENDER --background --factory-startup --python build_room3.py -- preview my-label   # quick look
$BLENDER --background --factory-startup --python build_room3.py -- final              # projA, projB, lamp-off, mesh, room.json
$BLENDER --background --factory-startup --python build_room3.py -- path               # the 48 push-in frames
./encode_path.sh                                            # room/push-in.mp4 / room/push-out.mp4
```

Look used for the published renders: `EXPO=0.0 FILL=1.6 AMB=0.012 AMB_COL=0.45,0.55,0.85 SUN=20 FAIRY=9 LAMP=75 SKY=1.5`.

## Credits

Design, 3D room, desktop shell, apps and games: [Kayzee XP](https://github.com/lefotugrapher/kayzee-xp) by Kshitiz Mittal, used with the author's permission. Content: Aditya Ranjan. Details in [CREDITS.md](CREDITS.md).
