// About Me: who the site owner is, at a glance, for recruiters.
import { h, setupRoot, iconSVG } from './projects.kit.js';
import resume from '../lib/resume-data.js';

// Original voxel portrait: a person in glasses behind a laptop.
const PORTRAIT = [
  '.......hhhhhh.......',
  '.....hhhhhhhhhh.....',
  '....hhHHhhhhhhhhh...',
  '...hhhhhhhhhhhhhhh..',
  '...hhhsssssssssshh..',
  '...hhssssssssssssh..',
  '...hsssssssssssssh..',
  '..fsKKKKssssKKKKsf..',
  '..fsKggKKKKKKggKsf..',
  '..fsKKKKssssKKKKsf..',
  '...sssssssSsssssss..',
  '...sssssssssssssss..',
  '....sssssmmmsssss...',
  '.....sssssssssss....',
  '.......SssssS.......',
  '...ccccwwwwwwcccc...',
  '..ccLLLLLLLLLLLLcc..',
  '.ccLLLLLLlgLLLLLLcc.',
  'cCcLLLLLLLLLLLLLLcCc',
  'cCkkkkkkkkkkkkkkkkCc',
];
const PAL = {
  h: '#1d1712', H: '#3d3029', s: '#b97a4c', S: '#94582f', f: '#c58656', m: '#7a3e22',
  K: '#22262e', g: '#cde8ff', L: '#9aa3b3', l: '#ffffff', k: '#59606d',
  c: '#2f5fa8', C: '#21477f', w: '#f3f3f3',
};

export function drawPortrait(px = 96) {
  const dpr = Math.min(2, window.devicePixelRatio || 1) || 1;
  const c = document.createElement('canvas');
  c.width = px * dpr; c.height = px * dpr;
  c.style.width = px + 'px'; c.style.height = px + 'px';
  c.setAttribute('role', 'img');
  c.setAttribute('aria-label', 'Voxel portrait of Aditya Ranjan at a laptop');
  const g = c.getContext('2d');
  g.scale(dpr, dpr);
  // sky + hill backdrop
  const sky = g.createLinearGradient(0, 0, 0, px);
  sky.addColorStop(0, '#2f7cf0'); sky.addColorStop(.62, '#8cc3ff'); sky.addColorStop(1, '#d8edff');
  g.fillStyle = sky; g.fillRect(0, 0, px, px);
  const cell = Math.floor(px / 22);
  const cols = Math.ceil(px / cell);
  for (let x = 0; x < cols; x++) {
    const top = Math.round(px * 0.66 + Math.sin(x * 0.42 + 1.2) * cell * 1.4);
    for (let y = top; y < px; y += cell) {
      g.fillStyle = ((x + Math.floor(y / cell)) % 3 === 0) ? '#46ad35' : '#3c9d2c';
      g.fillRect(x * cell, y, cell, cell);
    }
    g.fillStyle = 'rgba(255,255,255,.22)'; g.fillRect(x * cell, top, cell, 1);
  }
  // little cloud
  g.fillStyle = 'rgba(255,255,255,.9)';
  [[2, 3, 4], [3, 2, 2], [15, 4, 4], [16, 3, 2]].forEach(([x, y, w]) => g.fillRect(x * cell, y * cell, w * cell, cell));
  // figure
  const ox = Math.round((px - 20 * cell) / 2), oy = px - 20 * cell;
  PORTRAIT.forEach((row, r) => [...row].forEach((ch, i) => {
    const col = PAL[ch]; if (!col) return;
    const x = ox + i * cell, y = oy + r * cell;
    g.fillStyle = col; g.fillRect(x, y, cell, cell);
    g.fillStyle = 'rgba(255,255,255,.16)'; g.fillRect(x, y, cell, 1);
    g.fillStyle = 'rgba(0,0,0,.14)'; g.fillRect(x, y + cell - 1, cell, 1);
  }));
  return c;
}

// small original badge icons for highlight cards
const BADGES = {
  intern: `<svg viewBox="0 0 32 32" width="32" height="32"><defs><linearGradient id="kxab1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7db8ff"/><stop offset="1" stop-color="#1f5fd0"/></linearGradient></defs>
    <rect x="4" y="5" width="24" height="16" rx="1.5" fill="url(#kxab1)" stroke="#16449a"/><rect x="6.5" y="7.5" width="19" height="11" fill="#0d2a63"/>
    <path d="M9 11h5M9 13.6h9M9 16.2h6" stroke="#7dffb0" stroke-width="1.3" stroke-linecap="round"/>
    <rect x="2" y="22" width="28" height="4" rx="1" fill="#c6ccd6" stroke="#6d7a8f"/><rect x="13" y="22.8" width="6" height="1.4" rx=".7" fill="#8a919e"/>
    <path d="M24 9.5l2.2 2.2L24 14" fill="none" stroke="#f7c21e" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  trophy: `<svg viewBox="0 0 32 32" width="32" height="32"><defs><linearGradient id="kxab2" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#ffe680"/><stop offset=".5" stop-color="#f7c21e"/><stop offset="1" stop-color="#c48a00"/></linearGradient></defs>
    <path d="M9 4h14v7a7 7 0 0 1-14 0z" fill="url(#kxab2)" stroke="#8a6200"/>
    <path d="M9 6.5H5.2a3.6 3.6 0 0 0 4.4 6M23 6.5h3.8a3.6 3.6 0 0 1-4.4 6" fill="none" stroke="#c48a00" stroke-width="1.6"/>
    <rect x="14.2" y="17.4" width="3.6" height="4.6" fill="#c48a00"/><rect x="9.5" y="22" width="13" height="5" rx="1" fill="#7b4a2a" stroke="#4d2c16"/>
    <path d="M16 6.6l1.1 2.3 2.5.3-1.8 1.7.5 2.5-2.3-1.2-2.3 1.2.5-2.5-1.8-1.7 2.5-.3z" fill="#fff6c8"/></svg>`,
  radar: `<svg viewBox="0 0 32 32" width="32" height="32"><defs><radialGradient id="kxab4" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#1f7a3a"/><stop offset="1" stop-color="#0b3a1a"/></radialGradient></defs>
    <circle cx="16" cy="16" r="13" fill="url(#kxab4)" stroke="#0a2a12"/><circle cx="16" cy="16" r="8.6" fill="none" stroke="#3fcf6a" stroke-width=".8" opacity=".7"/>
    <circle cx="16" cy="16" r="4.3" fill="none" stroke="#3fcf6a" stroke-width=".8" opacity=".7"/><path d="M16 3v26M3 16h26" stroke="#3fcf6a" stroke-width=".6" opacity=".5"/>
    <path d="M16 16L26.4 8.2A13 13 0 0 0 16 3z" fill="#7dffb0" opacity=".35"/><path d="M16 16L26.4 8.2" stroke="#b6ffd0" stroke-width="1.2"/>
    <circle cx="21.5" cy="10.5" r="1.6" fill="#ffcf2e"/><circle cx="10" cy="20" r="1.2" fill="#e3461f"/></svg>`,
  research: `<svg viewBox="0 0 32 32" width="32" height="32"><defs><linearGradient id="kxab3" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#e4e8ef"/></linearGradient></defs>
    <rect x="3" y="4" width="26" height="17" rx="1" fill="url(#kxab3)" stroke="#5b616c"/><rect x="2" y="3" width="28" height="2.4" rx="1" fill="#8a919e"/>
    <rect x="7" y="13" width="3.4" height="5" fill="#2f9be0"/><rect x="12.4" y="10" width="3.4" height="8" fill="#3caa3c"/><rect x="17.8" y="7.4" width="3.4" height="10.6" fill="#f7c21e"/>
    <path d="M16 21v6M11 29l5-2.4 5 2.4" stroke="#5b616c" stroke-width="1.6" fill="none" stroke-linecap="round"/></svg>`,
};

export default {
  id: 'about',
  title: 'About Me',
  icon: 'about',
  size: [660, 590],
  minSize: [360, 320],
  single: true,
  resizable: true,
  mount(root, ctx) {
    const bag = setupRoot(root);
    const nameEl = h('h1', { class: 'ab-name', text: resume.name });
    const nickEl = h('span', { class: 'ab-nick', text: resume.nickname ? `"${resume.nickname}"` : '', hidden: !resume.nickname });
    const roleEl = h('p', { class: 'ab-role', text: resume.tagline.replace(/\s*\|\s*/g, ' · ') });
    const locEl = h('p', { class: 'ab-loc' }, h('span', { class: 'ab-pin', 'aria-hidden': 'true' }), h('span', { text: resume.location }));
    const bioEl = h('p', { class: 'ab-bio', text: resume.summary });

    const cards = resume.highlights.map((hl) => h('article', { class: 'ab-card' },
      h('span', { class: 'ab-badge', html: BADGES[hl.key] || '' }),
      h('div', { class: 'ab-card-text' }, h('h3', { text: hl.title }), h('p', { text: hl.text }))));

    const chips = resume.chips.map((c) => h('li', { class: 'ab-chip', text: c }));

    const btnResume = h('button', { class: 'xp-btn default', type: 'button' }, h('span', { html: iconSVG('doc', 16) }), 'Open My Resume');
    const btnProjects = h('button', { class: 'xp-btn', type: 'button' }, h('span', { html: iconSVG('folder', 16) }), 'View My Projects');
    const btnContact = h('button', { class: 'xp-btn', type: 'button' }, h('span', { html: iconSVG('mail', 16) }), 'Contact Me');
    const btnLinked = h('button', { class: 'xp-btn', type: 'button', hidden: true }, h('span', { html: iconSVG('linkedin', 16) }), 'LinkedIn');
    const btnGithub = h('button', { class: 'xp-btn', type: 'button', hidden: true }, h('span', { html: iconSVG('web', 16) }), 'GitHub');
    btnResume.addEventListener('click', () => ctx.openApp('resume'));
    btnProjects.addEventListener('click', () => ctx.openApp('projects'));
    btnContact.addEventListener('click', () => ctx.openApp('contact'));

    const avatar = h('div', { class: 'ab-avatar' });
    avatar.append(drawPortrait(96));

    root.append(
      h('div', { class: 'ab-scroll' },
        h('header', { class: 'ab-head' },
          avatar,
          h('div', { class: 'ab-id' }, h('div', { class: 'ab-nameline' }, nameEl, nickEl), roleEl, locEl)),
        h('div', { class: 'ab-body' },
          h('section', { class: 'ab-sec' }, h('h2', { text: 'About me' }), bioEl),
          h('section', { class: 'ab-sec' }, h('h2', { text: 'Highlights' }), h('div', { class: 'ab-cards' }, cards)),
          h('section', { class: 'ab-sec' }, h('h2', { text: 'Skills' }), h('ul', { class: 'ab-chips' }, chips)),
          h('section', { class: 'ab-sec' }, h('h2', { text: 'Credentials and achievements' }),
            h('ul', { class: 'ab-creds' }, (resume.credentials || []).map((c) => h('li', { text: c })))),
          h('p', { class: 'ab-credit' },
            'Design and 3D desktop concept inspired by Kayzee XP by Kshitiz Mittal (',
            h('a', { href: 'https://github.com/lefotugrapher/kayzee-xp', target: '_blank', rel: 'noopener', text: 'github.com/lefotugrapher/kayzee-xp' }),
            '), used with the author\'s permission.'))),
      h('footer', { class: 'ab-actions' }, btnResume, btnProjects, btnContact, btnLinked, btnGithub));

    let alive = true;
    ctx.site.then((site) => {
      if (!alive) return;
      const s = (site && site.settings) || {};
      if (s.displayName) nameEl.textContent = s.displayName;
      if (s.nickname) { nickEl.textContent = `"${s.nickname}"`; nickEl.hidden = false; }
      if (s.role) roleEl.textContent = s.role;
      if (s.location) locEl.lastChild.textContent = s.location;
      if (s.about) bioEl.textContent = s.about;
      if (s.github) {
        btnGithub.hidden = false;
        btnGithub.addEventListener('click', () => window.open(s.github, '_blank', 'noopener'));
      }
      if (s.linkedin) {
        btnLinked.hidden = false;
        btnLinked.addEventListener('click', () => window.open(s.linkedin, '_blank', 'noopener'));
      }
    }).catch(() => {});

    return {
      unmount() { alive = false; bag.dispose(); },
      onFocus() {},
    };
  },
};
