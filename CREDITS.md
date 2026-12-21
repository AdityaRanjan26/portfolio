# Credits

Design and 3D desktop concept inspired by Kayzee XP by Kshitiz Mittal (github.com/lefotugrapher/kayzee-xp), used with the author's permission.

## What comes from Kayzee XP

- The 3D room: the procedural Blender scene, the projection renderer, the push-in film and its camera path.
- The XP-style desktop: boot and login screens, window manager, taskbar, Start menu, voxel icons, the grass hill.
- The apps and games: résumé viewer, project explorer and browser, mail, notepad, paint, recycle bin, music player, guestbook, Mines, Solitaire, Pinball, Grass Snake, Inbox Zero, Reversi, Headline Rush.
- The admin page and the serverless functions (site data, contact, guestbook, visits, links, Spotify).

The original repository has no LICENSE file and states "Copyright © 2026 Kshitiz Mittal". This adaptation relies on the author's permission to reuse it. Keep this credit, and the credit line in the About Me window, the plain page and the README.

## What was replaced

Everything about the original author as a person: name, nickname, bio, résumé, contact details, projects and covers, client work, the playlist, the campaign posters and drawings on the walls, the lanyard and other room text, photos, videos and build snapshots. None of it is in this repository. The full list is in [docs/REPLACE_CHECKLIST.md](docs/REPLACE_CHECKLIST.md).

## New in this version

- Content: Aditya Ranjan.
- Room wall art (posters, desk sketches, notebook covers): drawn by `blender/make_art.py`.
- New login avatar, About Me portrait, highlight badges, Open Graph image, icons, plain fallback page.
- `blender/repaint_renders.py`: paints the new art and labels into the existing renders and film frames without Blender.
