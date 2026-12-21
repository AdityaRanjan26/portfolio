"""Repaints the wall art, notebooks and small labels inside the already-rendered room images and films,
without Blender. Used when the art changes but nobody can re-render (see docs/FOLLOWUPS.md).

How it works: every piece is a flat rectangle at a known 3D pose (from build_room.py / props3.py and the
hot boxes in room/room.json). For each target image we know the exact camera (projA, projB, projA_off,
the loading poster and each of the 48 push-in film frames, using the same path maths as tail3.py), so a
piece's four corners project to a quad and the texture maps in with one homography. The light that fell on
the old texture is recovered as a smooth per-channel ratio (render / old texture, both blurred) and laid
over the new art; pixels the old texture cannot explain (pins, fairy-light wire, bulbs) are kept from the
render. Text meshes (lanyard card, monitor badge) are wiped with a morphological close and redrawn.

Run from the repo root (needs the ORIGINAL textures, read from git):  python3 room/repaint_renders.py
"""
import io
import json
import math
import os
import shutil
import subprocess
import sys

import numpy as np
from PIL import Image, ImageDraw, ImageFilter, ImageFont

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SITE = os.path.join(ROOT, 'room')      # the served room (the original project kept it under site/room)
TEX = os.path.join(ROOT, 'blender', 'tex')
META = json.load(open(os.path.join(SITE, 'room.json')))
# The original textures and renders are not kept in this repository. Point ORIGINAL_REPO at a clone of the
# original project (the URL is in CREDITS.md); ORIGINAL_REV picks the revision, HEAD by default.
ORIGINAL_REPO = os.environ.get('ORIGINAL_REPO', os.path.join(os.path.dirname(ROOT), 'original-room'))
ORIGINAL_REV = os.environ.get('ORIGINAL_REV', 'HEAD')

# scene constants (build_room.py)
DZ = 0.76
MX, MY = -0.02, 0.50
MZ = DZ + 0.06
CW, CH, CD = 0.46, 0.40, 0.30
SC = np.array((MX, MY - 0.02 - CD / 2 - 0.009, MZ + CH / 2 + 0.015))


def git_bytes(path):
    if not os.path.isdir(ORIGINAL_REPO):
        sys.exit(f'repaint_renders: no clone of the original project at {ORIGINAL_REPO} (set ORIGINAL_REPO; see README)')
    return subprocess.run(['git', '-C', ORIGINAL_REPO, 'show', f'{ORIGINAL_REV}:{path}'], check=True, capture_output=True).stdout


def git_image(path):
    return Image.open(io.BytesIO(git_bytes(path))).convert('RGB')


# ------------------------------------------------------------------ cameras
class Cam:
    """Pinhole camera, horizontal field of view, image aspect w/h."""

    def __init__(self, pos, fwd, up, fov_h_deg, aspect=1.0):
        self.pos = np.asarray(pos, float)
        f = np.asarray(fwd, float); self.f = f / np.linalg.norm(f)
        r = np.cross(self.f, np.asarray(up, float)); self.r = r / np.linalg.norm(r)
        self.u = np.cross(self.r, self.f)
        self.th = math.tan(math.radians(fov_h_deg) / 2)
        self.aspect = aspect

    def project(self, p, W, H):
        d = np.asarray(p, float) - self.pos
        z = d @ self.f
        x = (d @ self.r) / z / self.th
        y = (d @ self.u) / z / (self.th / self.aspect)
        return ((x * 0.5 + 0.5) * W, (0.5 - y * 0.5) * H)


def cam_from_meta(c, aspect=1.0, fov=None):
    return Cam(c['pos'], c['fwd'], c['up'], fov or c['fov'], aspect)


def path_cams(n=48):
    """The push-in path, exactly as tail3.py renders it."""
    A_POS, A_TGT = np.array((0.20, -1.70, 1.40)), np.array((0.12, 0.40, 1.03))
    fwdA = (A_TGT - A_POS) / np.linalg.norm(A_TGT - A_POS)
    upA = np.asarray(META['camA']['up'], float)
    lookA = A_POS + fwdA * np.linalg.norm(SC - A_POS)
    B_POS = SC + np.array((0, -0.40, 0))
    t0, t1 = math.tan(math.radians(36)), math.tan(math.radians(META['camB']['fov'] / 2))
    ease = lambda x: 4 * x ** 3 if x < 0.5 else 1 - (-2 * x + 2) ** 3 / 2
    out = []
    for i in range(n):
        e = ease(i / (n - 1))
        pos = A_POS + (B_POS - A_POS) * e
        look = lookA + (SC - lookA) * e
        up = upA + (np.array((0, 0, 1.0)) - upA) * e; up /= np.linalg.norm(up)
        fov = math.degrees(2 * math.atan(t0 + (t1 - t0) * e))
        out.append(Cam(pos, look - pos, up, fov))
    return out


# ------------------------------------------------------------------ pieces (3D rectangles)
def wall_rect(center, w, h, rz):
    """Plane rotated (90deg, rz, 0): lies on the wall facing -Y. Corners TL, TR, BR, BL."""
    c = np.asarray(center, float)
    ex = np.array((math.cos(rz), 0, -math.sin(rz))) * w / 2
    ey = np.array((math.sin(rz), 0, math.cos(rz))) * h / 2
    return [c - ex + ey, c + ex + ey, c + ex - ey, c - ex - ey]


def desk_rect(center, w, h, rz):
    """Plane rotated (0, 0, rz): lies flat, texture top toward +Y."""
    c = np.asarray(center, float)
    ex = np.array((math.cos(rz), math.sin(rz), 0)) * w / 2
    ey = np.array((-math.sin(rz), math.cos(rz), 0)) * h / 2
    return [c - ex + ey, c + ex + ey, c + ex - ey, c - ex - ey]


def hot_center(name):
    a, b = META['hot'][name]
    return [(a[i] + b[i]) / 2 for i in range(3)]


Y1 = META['hot']['poster_destress'][0][1] + 0.004   # back wall plane (posters sit 4 mm in front)
PIECES = []   # (old texture path in git, new texture file, corners)
for name, old, new, w, aspect in [('poster_destress', 'poster-destress', 'poster-ship', 0.40, 1024 / 819),
                                  ('poster_ball', 'poster-ball', 'poster-ar', 0.36, 1024 / 724),
                                  ('poster_reset', 'poster-reset', 'poster-whisper', 0.30, 1024 / 819)]:
    PIECES.append((f'room/tex/{old}.png', f'{new}.png', wall_rect(hot_center(name), w, w * aspect, 0.0)))
for k, (old, new, w, rz) in enumerate([('draw-2-breathe-in-a-box', 'draw-neuron', 0.17, 0.07),
                                        ('draw-6-go-look-at-the-sky', 'draw-attention', 0.17, -0.06),
                                        ('draw-3-shake-it-out', 'draw-descent', 0.16, 0.05),
                                        ('draw-5-look-around', 'draw-graph', 0.17, -0.08),
                                        ('draw-8-do-it-together', 'draw-liquid', 0.15, 0.04)]):
    PIECES.append((f'room/tex/{old}.png', f'{new}.png', wall_rect(hot_center('drawing%d' % k), w, w * 1.25, rz)))
# desk notebook (top of the stack) and the comic stack under the desk
# (the notebook's spin is random in props3.py; 0.35 rad was fitted once against projA by correlation)
DESK = [('room/tex/mag-2-everything-due.png', 'mag-retrieve.png', desk_rect((-0.60, 0.19, DZ + 0.0190), 0.20, 0.25, 0.35)),
        ('room/tex/mag-6-not-alone.png', 'mag-ship.png', desk_rect((-0.20, 0.52, 0.012 + 11 * 0.0065 - 0.002), 0.19, 0.26, 0.10))]

# text meshes to wipe and redraw: (corners of the area, new text, ink colour guess)
LANYARD = wall_rect((MX - CW / 2 + 0.005, MY - 0.175 - 0.0035, MZ + CH * 0.30), 0.050, 0.074, 0.12)
# book spines on the desk (build_room.py): light titles reading bottom-to-top between two gilt bands
SPINES = []
_bx = -0.67
for _i, ((_w, _h, _d), _tilt, _title) in enumerate(zip([(0.030, 0.235, 0.16), (0.038, 0.205, 0.15), (0.026, 0.25, 0.17), (0.044, 0.19, 0.14), (0.032, 0.22, 0.155)],
                                                       (0.0, 0.0, 0.03, 0.0, -0.02), ['PYTHON', 'PYTORCH', 'DEEP LEARNING', 'SQL', 'ALGORITHMS'])):
    _cx = _bx + _w / 2
    _r = wall_rect((_cx, 0.66 - _d / 2 - 0.0014, DZ + _h / 2), _w * 0.62, _h - 0.075, _tilt)   # TL, TR, BR, BL of the spine face
    SPINES.append(([_r[3], _r[0], _r[1], _r[2]], _title, _w))     # text runs up the spine, letter tops to the left
    _bx += _w + 0.0015
# the CRT glass shows a screenshot of the desktop (room/desktop.jpg) in every render
SCREEN = wall_rect(SC, META['screen']['w'], META['screen']['h'], 0.0)
BADGE = wall_rect((MX - CW / 2 + 0.07 + 0.026, MY - 0.02 - CD / 2 - 0.0015, MZ + 0.024 + 0.0055), 0.066, 0.020, 0.0)


# ------------------------------------------------------------------ image maths
def homography(src, dst):
    """3x3 H with dst ~ H @ src."""
    A = []
    for (x, y), (u, v) in zip(src, dst):
        A.append([x, y, 1, 0, 0, 0, -u * x, -u * y, -u])
        A.append([0, 0, 0, x, y, 1, -v * x, -v * y, -v])
    _, _, vt = np.linalg.svd(np.asarray(A, float))
    H = vt[-1].reshape(3, 3)
    return H / H[2, 2]


def warp(tex, quad, W, H):
    """Render `tex` into a W x H canvas so its corners land on `quad` (TL, TR, BR, BL). Returns (rgb float, mask)."""
    tw, th = tex.size
    src = [(0, 0), (tw, 0), (tw, th), (0, th)]
    Hm = homography(quad, src)           # output pixel -> texture pixel
    coeffs = (Hm / Hm[2, 2]).flatten()[:8]
    out = tex.transform((W, H), Image.PERSPECTIVE, tuple(coeffs), resample=Image.BICUBIC)
    m = Image.new('L', (tw, th), 255).transform((W, H), Image.PERSPECTIVE, tuple(coeffs), resample=Image.BILINEAR)
    return np.asarray(out, np.float32), np.asarray(m, np.float32) / 255.0


def _kernel(r):
    r = float(r)
    n = max(1, int(math.ceil(r * 3)))
    x = np.arange(-n, n + 1, dtype=np.float32)
    k = np.exp(-0.5 * (x / r) ** 2)
    return k / k.sum()


def _conv1(a, k, axis):
    n = len(k) // 2
    pad = [(0, 0)] * a.ndim
    pad[axis] = (n, n)
    ap = np.pad(a, pad, mode='edge')
    out = np.zeros_like(a)
    for i, w in enumerate(k):
        sl = [slice(None)] * a.ndim
        sl[axis] = slice(i, i + a.shape[axis])
        out += w * ap[tuple(sl)]
    return out


def blur(a, r):
    """Gaussian blur on float arrays (HxW or HxWxC), separable."""
    k = _kernel(r)
    return _conv1(_conv1(a.astype(np.float32), k, 0), k, 1)


def quad_size(q):
    q = np.asarray(q)
    return max(np.linalg.norm(q[1] - q[0]), np.linalg.norm(q[2] - q[1]))


def repaint_piece(img, old_tex, new_tex, quad, keep_occluders=True):
    """img: float32 HxWx3 (0..255), modified in place."""
    H, W = img.shape[:2]
    size = quad_size(quad)
    if size < 6:
        return
    xs = [p[0] for p in quad]; ys = [p[1] for p in quad]
    if max(xs) < 0 or min(xs) > W or max(ys) < 0 or min(ys) > H:
        return
    pad = int(size * 0.25) + 8
    x0, x1 = max(0, int(min(xs)) - pad), min(W, int(max(xs)) + pad)
    y0, y1 = max(0, int(min(ys)) - pad), min(H, int(max(ys)) + pad)
    sub = img[y0:y1, x0:x1]
    q = [(x - x0, y - y0) for x, y in quad]
    sw, sh = x1 - x0, y1 - y0
    old, m = warp(old_tex, q, sw, sh)
    new, _ = warp(new_tex.resize(old_tex.size, Image.LANCZOS), q, sw, sh)
    r = max(2.0, size / 10)
    # light on the piece: smooth per-channel ratio between the render and the flat texture
    wsum = blur(m, r) + 1e-4
    shade = blur(sub * m[..., None], r) / wsum[..., None] / (blur(old * m[..., None], r) / wsum[..., None] + 6.0)
    shade = np.clip(shade, 0.0, 3.0)
    pred_old = old * shade
    # what the old texture can't explain (pins, wire, bulbs in front) stays as rendered
    resid = np.abs(sub - pred_old).mean(-1)
    resid = blur(resid, 0.8)
    keep = np.clip((resid - 55.0) / 40.0, 0, 1) if keep_occluders else np.zeros_like(resid)
    keep = np.maximum(keep, 1 - np.clip((m - 0.02) / 0.9, 0, 1))
    soft_edge = blur(m, 0.7)
    a = np.clip(soft_edge, 0, 1) * (1 - keep)
    out = new * shade
    sub[:] = sub * (1 - a[..., None]) + out * a[..., None]


def redraw_text(img, quad, text, font_path, ink_rgb_hint=None, light_ink=False, k_px=None, scale=0.62):
    """Wipe thin text inside quad (morphological close on the patch) and write `text` across it."""
    H, W = img.shape[:2]
    size = quad_size(quad)
    if size < 10:
        return
    xs = [p[0] for p in quad]; ys = [p[1] for p in quad]
    if max(xs) < 0 or min(xs) > W or max(ys) < 0 or min(ys) > H:
        return
    pad = 4
    x0, x1 = max(0, int(min(xs)) - pad), min(W, int(max(xs)) + pad + 1)
    y0, y1 = max(0, int(min(ys)) - pad), min(H, int(max(ys)) + pad + 1)
    sub = img[y0:y1, x0:x1]
    sw, sh = x1 - x0, y1 - y0
    q = [(x - x0, y - y0) for x, y in quad]
    patch = Image.fromarray(np.clip(sub, 0, 255).astype(np.uint8))
    k = max(3, int(k_px if k_px else size / 9) | 1)
    if light_ink:   # light letters on a dark ground: open (min, then max)
        clean = patch.filter(ImageFilter.MinFilter(k)).filter(ImageFilter.MaxFilter(k)).filter(ImageFilter.GaussianBlur(k / 3))
    else:           # dark letters on a light ground: close (max, then min)
        clean = patch.filter(ImageFilter.MaxFilter(k)).filter(ImageFilter.MinFilter(k)).filter(ImageFilter.GaussianBlur(k / 3))
    clean = np.asarray(clean, np.float32)
    # ink colour: the darkest tenth of the original patch inside the quad
    mask_img = Image.new('L', (sw, sh), 0)
    ImageDraw.Draw(mask_img).polygon(q, fill=255)
    m = np.asarray(mask_img.filter(ImageFilter.GaussianBlur(1.2)), np.float32) / 255.0
    inside = sub[m > 0.5]
    if inside.size == 0:
        return
    lum = inside.mean(-1)
    if ink_rgb_hint is not None:
        ink = np.asarray(ink_rgb_hint, np.float32)
    elif light_ink:
        ink = inside[(lum >= np.percentile(lum, 90)) & (lum <= np.percentile(lum, 98))].mean(0)
    else:
        ink = inside[lum <= np.percentile(lum, 8)].mean(0)
    base = sub * (1 - m[..., None]) + clean * m[..., None]
    # text drawn flat on a texture, then warped onto the quad
    TW, TH = 400, int(400 * np.linalg.norm(np.subtract(q[3], q[0])) / max(1e-3, np.linalg.norm(np.subtract(q[1], q[0]))))
    TH = max(40, TH)
    t = Image.new('L', (TW, TH), 0)
    d = ImageDraw.Draw(t)
    tex = text_texture(text, font_path, q, scale)
    a, mm = warp(tex, q, sw, sh)
    alpha = (a[..., 0] / 255.0) * mm * 0.92
    sub[:] = base * (1 - alpha[..., None]) + ink * alpha[..., None]


def dominant_colour(px, ink, k=3, iters=12):
    """The surface's own colour: the biggest k-means cluster that is not the ink."""
    rng = np.random.default_rng(0)
    pts = px[rng.choice(len(px), min(len(px), 4000), replace=False)].astype(np.float32)
    feat = lambda c: np.concatenate([c / (c.sum(-1, keepdims=True) + 1e-3) * 300, c.mean(-1, keepdims=True) * 0.4], -1)
    f = feat(pts)
    cent = f[rng.choice(len(f), k, replace=False)]
    for _ in range(iters):
        lab = np.argmin(((f[:, None] - cent[None]) ** 2).sum(-1), 1)
        cent = np.stack([f[lab == j].mean(0) if (lab == j).any() else cent[j] for j in range(k)])
    counts = np.bincount(lab, minlength=k)
    means = np.stack([pts[lab == j].mean(0) if counts[j] else np.full(3, 1e9) for j in range(k)])
    ink_d = np.abs(means - ink).mean(-1)
    order = np.argsort(-counts)
    for j in order:
        if ink_d[j] > 30 and counts[j] > 0:
            return means[j]
    return np.median(px, 0)


def masked_blur(a, m, r):
    w = blur(m, r)
    return blur(a * m[..., None], r) / (w[..., None] + 1e-4)


def text_texture(text, font_path, q, scale=0.62):
    TW = 400
    TH = max(40, int(TW * np.linalg.norm(np.subtract(q[3], q[0])) / max(1e-3, np.linalg.norm(np.subtract(q[1], q[0])))))
    t = Image.new('L', (TW, TH), 0)
    d = ImageDraw.Draw(t)
    fs = int(TH * scale)
    f = ImageFont.truetype(font_path, fs)
    while d.textlength(text, font=f) > TW * 0.86 and fs > 6:
        fs -= 2; f = ImageFont.truetype(font_path, fs)
    tw = d.textlength(text, font=f)
    bb = d.textbbox((0, 0), text, font=f)
    d.text(((TW - tw) / 2, (TH - (bb[3] - bb[1])) / 2 - bb[1]), text, font=f, fill=255)
    return Image.merge('RGB', [t, t, t])


def redraw_spine(img, quad, text, font_path):
    """Book spine: repainted only when nothing stands in front of it in this view (lamp arm, lanyard...).
    An obstructed spine is left exactly as rendered; re-rendering in Blender fixes those (docs/FOLLOWUPS.md)."""
    H, W = img.shape[:2]
    xs = [p[0] for p in quad]; ys = [p[1] for p in quad]
    if quad_size(quad) < 16 or min(xs) < 0 or max(xs) > W or min(ys) < 0 or max(ys) > H:
        return False
    x0, x1 = int(min(xs)), int(max(xs)) + 1
    y0, y1 = int(min(ys)), int(max(ys)) + 1
    sub = img[y0:y1, x0:x1]
    q = [(x - x0, y - y0) for x, y in quad]
    qm = Image.new('L', (x1 - x0, y1 - y0), 0); ImageDraw.Draw(qm).polygon(q, fill=255)
    inq = np.asarray(qm.filter(ImageFilter.MinFilter(3)), np.float32) > 127
    inside = sub[inq]
    if len(inside) < 50:
        return False
    lum = inside.mean(-1)
    base = dominant_colour(inside, inside[lum >= np.percentile(lum, 97)].mean(0))
    chroma = lambda c: c / (c.sum(-1, keepdims=True) + 1e-3)
    near = (np.abs(chroma(inside) - chroma(base)).sum(-1) < 0.12)
    if os.environ.get("DEBUG_SPINES"): print(text, round(float(near.mean()), 3))
    if near.mean() < 0.75:          # something else covers part of this spine here
        return False
    across = np.linalg.norm(np.subtract(q[3], q[0]))
    redraw_text(img, quad, text, font_path, light_ink=True, k_px=max(3, across / 3), scale=0.5)
    return True


INTER_B = '/usr/share/fonts/opentype/inter/Inter-Bold.otf'


def repaint_image(arr, cam, olds, news):
    W, H = arr.shape[1], arr.shape[0]
    for old_path, new_name, corners in PIECES:
        q = [cam.project(p, W, H) for p in corners]
        repaint_piece(arr, olds[old_path], news[new_name], q)
    for old_path, new_name, corners in DESK:
        repaint_piece(arr, olds[old_path], news[new_name], [cam.project(p, W, H) for p in corners])
    repaint_piece(arr, olds['site/room/desktop.jpg'], news['desktop.jpg'], [cam.project(p, W, H) for p in SCREEN], keep_occluders=False)
    redraw_text(arr, [cam.project(p, W, H) for p in LANYARD], 'AR', INTER_B)
    redraw_text(arr, [cam.project(p, W, H) for p in BADGE], 'aditya', INTER_B)
    for corners, title, w in SPINES:
        q = [cam.project(p, W, H) for p in corners]
        redraw_spine(arr, q, title, INTER_B)


def load_textures():
    olds = {p: git_image(p) for p, *_ in PIECES}
    olds.update({p: git_image(p) for p, *_ in DESK})
    news = {n: Image.open(os.path.join(TEX, n)).convert('RGB') for _, n, *_ in PIECES}
    news.update({n: Image.open(os.path.join(TEX, n)).convert('RGB') for _, n, *_ in DESK})
    olds['site/room/desktop.jpg'] = git_image('site/room/desktop.jpg')
    news['desktop.jpg'] = Image.open(os.path.join(SITE, 'desktop.jpg')).convert('RGB')   # capture it first (README: Room renders)
    return olds, news


def save_jpg(arr, path, quality):
    Image.fromarray(np.clip(arr + 0.5, 0, 255).astype(np.uint8)).save(path, quality=quality, optimize=True, progressive=True)


def stills(olds, news):
    jobs = [('projA.jpg', cam_from_meta(META['camA']), 92), ('projA_off.jpg', cam_from_meta(META['camA']), 92),
            ('projB.jpg', cam_from_meta(META['camB']), 92),
            ('poster.jpg', Cam(META['camA']['pos'], META['camA']['fwd'], META['camA']['up'], 67.0, 1600 / 999), 86)]   # CamPreview in tail3.py
    for name, cam, ql in jobs:
        src = git_image(f'site/room/{name}')
        arr = np.asarray(src, np.float32).copy()
        repaint_image(arr, cam, olds, news)
        save_jpg(arr, os.path.join(SITE, name), ql)
        print('repainted', name)


def films(olds, news, tmp):
    cams = path_cams(48)
    os.makedirs(tmp, exist_ok=True)
    src = os.path.join(tmp, 'push-in-orig.mp4')
    open(src, 'wb').write(git_bytes('site/room/push-in.mp4'))
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', src, '-vf', 'scale=in_range=tv:out_range=pc', os.path.join(tmp, 'f%03d.png')], check=True)
    for i, cam in enumerate(cams):
        p = os.path.join(tmp, 'f%03d.png' % (i + 1))
        arr = np.asarray(Image.open(p).convert('RGB'), np.float32).copy()
        repaint_image(arr, cam, olds, news)
        Image.fromarray(np.clip(arr + 0.5, 0, 255).astype(np.uint8)).save(os.path.join(tmp, 'g%03d.png' % i))
        print('frame', i, end='\r')
    vf = 'scale=in_range=pc:out_range=tv:out_color_matrix=bt709,format=yuv420p'
    enc = ['-c:v', 'libx264', '-preset', 'slow', '-crf', '17', '-g', '30', '-bf', '0', '-color_primaries', 'bt709', '-color_trc', 'bt709',
           '-colorspace', 'bt709', '-color_range', 'tv', '-movflags', '+faststart', '-an']
    # 48 rendered frames, motion-interpolated to 118 frames at 60 fps (room.js PATH: frames 118, fps 60). The input rate
    # 2820/117 puts source frame 47 exactly on output frame 117, so the film still starts and ends on real renders;
    # the last frame is repeated twice so the interpolator has something past the end.
    for k in (48, 49):
        shutil.copyfile(os.path.join(tmp, 'g047.png'), os.path.join(tmp, 'g%03d.png' % k))
    h = os.path.join(tmp, 'h60')
    shutil.rmtree(h, ignore_errors=True); os.makedirs(h)
    mi = 'minterpolate=fps=60:mi_mode=mci:mc_mode=aobmc:me_mode=bidir:me=umh:mb_size=8:search_param=96:vsbmc=1:scd=none'
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-framerate', '2820/117', '-i', os.path.join(tmp, 'g%03d.png'), '-vf', mi,
                    '-frames:v', '118', os.path.join(h, 'h%03d.png')], check=True)
    g = os.path.join(h, 'h%03d.png')
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-framerate', '60', '-i', g, '-vf', vf, *enc, os.path.join(SITE, 'push-in.mp4')], check=True)
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-framerate', '60', '-i', g, '-vf', 'reverse,' + vf, *enc, os.path.join(SITE, 'push-out.mp4')], check=True)
    print('\nre-encoded push-in.mp4 and push-out.mp4')


if __name__ == '__main__':
    olds, news = load_textures()
    what = sys.argv[1:] or ['stills', 'films']
    if 'stills' in what:
        stills(olds, news)
    if 'films' in what:
        films(olds, news, os.environ.get('TMPDIR_FRAMES', os.path.join(ROOT, 'blender', 'build', 'repaint')))
