# Follow-ups

Things only Aditya can provide, and things that need Blender. Nothing here blocks the site from working.

## Content (only Aditya can provide)

- [ ] **Résumé PDF.** Replace `assets/Aditya-Ranjan-Resume.pdf`. The current file is a stand-in printed from the on-screen résumé (`dev/cv-print.html`), now with the phone number and the CCL location. Keep the same file name, or set `resumePdfUrl` in the admin page.
  - The PDF that came with the brief (`Aditya_Ranjan_Resume_Founders_Office.pdf`) was **not** used as the download. It names the internal CCL project and the regulations it covers, and includes the "reduced development cycle by 70%" line. The brief asks for the CCL description to stay generic and for that claim to be dropped. Check the PDF before publishing it. Aditya Ranjan later asked for the phone number on the site too: it is the `phone` setting (admin page), shown in the résumé header, the Contact window and the plain page.
- [ ] **Project links.** For each project in `data/site.json`, fill `links.github` and `links.demo`. `url` can point to a page that should open inside the Explorer window. Empty values stay hidden.
- [x] **CCL internship location.** Ranchi, Jharkhand (`lib/resume-data.js`).
- [ ] **Music** (later). Set to the album *AUJLA SZN 1* for now; swap in any Spotify playlist or album link in `settings.spotifyPlaylist` in `data/site.json` (or the admin page).
- [x] **Photo on the room poster.** The poster above the desk shows `blender/photo/aditya-ranjan.jpg` (drawn by `blender/make_art.py`, painted into the renders and films by `blender/repaint_renders.py`; link previews rebuilt by `blender/make_og.py`). The About Me window and the login tile keep their voxel portraits, which match the desktop style.
- [x] **Production domain.** `https://portfolio-sooty-chi-78.vercel.app` (the résumé link) is in the Open Graph tags, canonical links, `sitemap.xml` and `robots.txt`.
- [ ] **Vercel environment variables.** `ADMIN_PASSWORD`, `SESSION_SECRET`, `BLOB_READ_WRITE_TOKEN`, plus the optional ones. See the README.

## Room renders (needs Blender 5.x)

Blender was not available, so `blender/repaint_renders.py` painted the new content into the existing renders (`projA.jpg`, `projA_off.jpg`, `projB.jpg`, `poster.jpg`) and into all 48 frames of `push-in.mp4` / `push-out.mp4`. It uses the exact camera of each image and carries the old lighting over, so it reads well, but a real re-render is cleaner. The Blender scripts already hold the new content, so one full rebuild (README → Rebuilding the room) fixes everything below:

- [ ] **Book spines behind the lamp.** Where the lamp arm stands in front of a spine, the repaint leaves that spine untouched, so parts of the old generic titles (for example "BRANDING" in the close-up) can still show. New titles in `build_room.py`: PYTHON, PYTORCH, DEEP LEARNING, SQL, ALGORITHMS.
- [ ] **Floppy disk labels** (tiny): the disks in the holder and the one on the notebook were labelled DEMO, PRESS, DRONE, SU, MIX and PHOTOS. Now DEMO, DATA, MODEL, AR, MIX and NOTES in `props3.py`. The baked pixels still carry the old words; they are a few pixels tall.
- [ ] **The floppy on the desk notebook** was partly painted over when the notebook cover was replaced (seat view only).
- [ ] **The CRT screen** in the renders now shows a screenshot of the new desktop (`room/desktop.jpg`). The live page draws its own screen over it, so this only shows in the loading poster and the Open Graph image.
- [ ] **Wall art lighting.** The new posters take their light from the old pixels. A re-render also gives them the right paper texture and the fairy-light reflections.

To redo the repaint after changing the art: `python3 blender/make_art.py && python3 blender/repaint_renders.py` (it reads the original, unpainted renders from a clone of the original project: `git clone <URL from CREDITS.md> ../original-room`, or set `ORIGINAL_REPO`). This repository does not keep the original renders, because they show the original author's posters and ID card.
