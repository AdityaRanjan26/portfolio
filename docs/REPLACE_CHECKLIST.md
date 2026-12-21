# Replace checklist

An inventory of everything in the original project (see CREDITS.md) that is
personal to its author, made by reading every file and grepping for the
author's name, brand, handle, college, town and storage prefixes before any change.
Each line is ticked once it has been replaced with Aditya Ranjan's content or removed.

## Data and content

- [x] `site/data/site.json`: settings (displayName, nickname, role, location, about, contactEmail, linkedin, spotifyPlaylist, featured) and 11 projects with Playbook URLs and covers
- [x] his CV PDF in `site/data/`: delete
- [x] `site/data/covers/*`: 11 project covers of his work, delete
- [x] `site/data/playlist-snapshot.json`, `docs/playlist-snapshot.json`, `site/playlist.js`: his Spotify playlist, remove
- [x] `site/media/russells-saloon-halloween.mp4`: his client video, delete
- [x] `site/lib/resume-data.js`: full CV (education, jobs, clients, highlights)
- [x] Guestbook starts empty (dev `.data` and any seeded entries)

## Shell and window manager

- [x] `site/index.html`: title and meta, boot screen owner and wordmark, login user, "Turn off …" wordmark, direct loader, noscript and static fallback (his email and LinkedIn)
- [x] `site/shell.js`: header comment, Explorer title, welcome dialog, error titles, Run commands (his name, `hire <name>`, sudo text), tray tip, Start menu name, balloon, shutdown screen
- [x] `site/wm.js`: header comment and window title strings
- [x] `site/main.js`, `site/world.js`, `site/sprites.js`, `site/style.css`, `site/xp.css`: comments naming him

## Apps

- [x] `apps/about.js`: portrait label, his employer icons (Canopy, Sharpz), bio
- [x] `apps/resume.js`: PDF path, about text, download filename
- [x] `apps/projects*.js`: message-box title, fake `.xp` URL with his brand, comments
- [x] `apps/browser.js/.css`: home URL, branded Explorer title, tagline about his campaign work
- [x] `apps/contact.js`: name chip, inbox label, `.ie` placeholder
- [x] `apps/notepad.js`: welcome text (his town)
- [x] `apps/media.js`: his video-work blurb
- [x] `apps/music.js/.css`: playlist owner, embed
- [x] `apps/guestbook.js`: default nick
- [x] Games (solitaire, pinball, mines, snake, inbox, reversi, typer): branded about dialogs, branded storage keys (the PR-themed pinball table and the typer word list are game design, kept as the brief asks)

## 3D room

- [x] `room/room.js`: monitor canvas text (name, wordmark), ART list (his posters, drawings, magazines), prop tips (lanyard, globe, backpack, plant), CV path, recruiter panel, iframe title, `kz.note` key
- [x] `room/index.html`: title, meta, OG and canonical on his domain, poster alt, noscript
- [x] his CV PDF in `site/room/`: delete
- [x] `room/art/*`: 11 images of his campaign work, replace
- [x] `room/og.jpg`, `room/poster.jpg`, `room/desktop.jpg`: replace
- [x] Baked renders `projA.jpg`, `projB.jpg`, `projA_off.jpg`: posters, drawings, magazines, his college lanyard
- [x] Baked films `push-in.mp4`, `push-out.mp4`: same props, every frame

## Admin, API and dev tooling

- [x] `admin/*`: brand name, fake host, link origin, Playbook placeholder
- [x] `api/_lib/store.js`: blob prefix
- [x] `api/visitors.js`, `api/admin/oembed.js` (user agent), `api/contact.js` (from and subject)
- [x] `dev/server.mjs`: default admin password, log line
- [x] `dev/cv-print.html`, `dev/apps-test.html`

## Repo and docs

- [x] `package.json`, `package-lock.json`: package name
- [x] `README.md`, `CONTRACT.md`, `deploy-room.sh`
- [x] `docs/superpowers/specs/*`: his design spec, remove
- [x] `room/build_room.py`, `room/props3.py` and other Blender scripts: comments and text naming him
- [x] `media/`: 33 MB of snapshots, GIFs and videos of his room and site, remove

## Notes on how each item was handled

- Project links, the CCL location, the playlist and the photo are left empty with TODOs: see `docs/FOLLOWUPS.md`.
- The baked renders and films were repainted in place (no Blender here); what could not be repainted cleanly is listed in `docs/FOLLOWUPS.md`.
- Games are kept as they were; only branded text and storage keys changed.
- The repository history starts from the replaced content, so none of the original personal files are in it.
