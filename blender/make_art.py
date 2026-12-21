"""Draws the room's wall art (posters, desk sketches, notebook covers) with Pillow.

Writes each piece twice: room/tex/<name>.png (Blender textures for build_room.py / props3.py)
and room/art/<name>.jpg (the lightbox images in the live room).
Run from the repo root:  python3 room/make_art.py
"""
import math
import os
import random

from PIL import Image, ImageDraw, ImageFilter, ImageFont

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
TEX = os.path.join(ROOT, 'blender', 'tex')
ART = os.path.join(ROOT, 'room', 'art')

INTER_XB = '/usr/share/fonts/opentype/inter/InterDisplay-ExtraBold.otf'
INTER_B = '/usr/share/fonts/opentype/inter/Inter-Bold.otf'
INTER = '/usr/share/fonts/opentype/inter/Inter-Regular.otf'
MONO = '/usr/share/fonts/truetype/jetbrains-mono/JetBrainsMono-Bold.ttf'
PHOTO = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'photo', 'aditya-ranjan.jpg')

PAPER = (236, 232, 222)
GRID = (214, 210, 200)
INK = (24, 24, 28)
BLUE = (52, 84, 214)
NAVY = (14, 22, 52)


def font(path, size):
    return ImageFont.truetype(path, size)


def save(img, name):
    os.makedirs(TEX, exist_ok=True)
    os.makedirs(ART, exist_ok=True)
    img.save(os.path.join(TEX, name + '.png'))
    img.convert('RGB').save(os.path.join(ART, name + '.jpg'), quality=88, optimize=True, progressive=True)


def grid_paper(w, h, step=34):
    im = Image.new('RGB', (w, h), PAPER)
    d = ImageDraw.Draw(im)
    for x in range(0, w, step):
        d.line([(x, 0), (x, h)], fill=GRID, width=1)
    for y in range(0, h, step):
        d.line([(0, y), (w, y)], fill=GRID, width=1)
    return im


def headline(d, xy, lines, f, fill=INK, lead=1.02):
    x, y = xy
    for ln in lines:
        d.text((x, y), ln, font=f, fill=fill)
        y += int(f.size * lead)
    return y


def wobble_line(d, pts, fill, width, seed=1, amp=2.2):
    """A crayon-ish line: several jittered passes."""
    rnd = random.Random(seed)
    for k in range(3):
        jit = [(x + rnd.uniform(-amp, amp), y + rnd.uniform(-amp, amp)) for x, y in pts]
        d.line(jit, fill=fill, width=max(1, width - k * 2), joint='curve')


def crayon_fill(im, box, fill, seed=1, density=0.9):
    """Scribbled fill inside a box."""
    d = ImageDraw.Draw(im)
    rnd = random.Random(seed)
    x0, y0, x1, y1 = box
    y = y0
    while y < y1:
        d.line([(x0 + rnd.uniform(0, 4), y + rnd.uniform(-2, 2)), (x1 - rnd.uniform(0, 4), y + rnd.uniform(-2, 2))], fill=fill, width=3)
        y += 4 / density


def header_strip(d, w, left, right, f):
    d.text((22, 18), left, font=f, fill=INK)
    tw = d.textlength(right, font=f)
    d.text((w - 22 - tw, 18), right, font=f, fill=INK)


def halftone(d, box, color, step=12, seed=3):
    x0, y0, x1, y1 = box
    for yy in range(y0, y1, step):
        for xx in range(x0, x1, step):
            t = (yy - y0) / max(1, (y1 - y0))
            r = step * 0.42 * (0.25 + 0.75 * (0.5 + 0.5 * math.sin(xx * 0.05 + t * 4)))
            d.ellipse([xx - r, yy - r, xx + r, yy + r], fill=color)


# ------------------------------------------------------------------ desk sketches (409 x 512)
def sketch(name, title, caption, draw_fn, n):
    w, h = 409, 512
    im = grid_paper(w, h, 26)
    d = ImageDraw.Draw(im)
    header_strip(d, w, 'desk sketches', f'{n}/5', font(MONO, 11))
    y = headline(d, (22, 52), title, font(INTER_XB, 38))
    draw_fn(im, d, (40, y + 18, w - 40, h - 90))
    f = font(INTER, 13)
    yy = h - 70
    for ln in caption:
        d.text((22, yy), ln, font=f, fill=INK)
        yy += 18
    save(im, name)


def neuron(im, d, box):
    x0, y0, x1, y1 = box
    cx, cy = (x0 + x1) / 2 + 30, (y0 + y1) / 2
    ins = [(x0 + 10, y0 + 20 + i * (y1 - y0 - 40) / 3) for i in range(4)]
    cols = [(230, 80, 60), (250, 180, 40), (60, 160, 80), (60, 120, 220)]
    for i, (p, c) in enumerate(zip(ins, cols)):
        wobble_line(d, [p, (cx, cy)], c, 7, seed=i)
        d.ellipse([p[0] - 12, p[1] - 12, p[0] + 12, p[1] + 12], fill=c)
    d.ellipse([cx - 46, cy - 46, cx + 46, cy + 46], fill=(250, 210, 90), outline=INK, width=4)
    d.text((cx - 13, cy - 22), 'Σ', font=font(INTER_XB, 40), fill=INK)
    wobble_line(d, [(cx + 46, cy), (x1 + 20, cy)], INK, 6, seed=9)
    d.polygon([(x1 + 22, cy), (x1 + 6, cy - 10), (x1 + 6, cy + 10)], fill=INK)


def attention(im, d, box):
    x0, y0, x1, y1 = box
    n = 6
    cw = min(x1 - x0, y1 - y0) / n
    x0 += ((x1 - x0) - cw * n) / 2
    rnd = random.Random(4)
    for r in range(n):
        for c in range(n):
            v = 0.15 + 0.85 * math.exp(-((r - c) ** 2) / 2.5) * (0.7 + 0.3 * rnd.random())
            col = tuple(int(PAPER[k] * (1 - v) + BLUE[k] * v) for k in range(3))
            pad = 3
            d.rectangle([x0 + c * cw + pad, y0 + r * cw + pad, x0 + (c + 1) * cw - pad, y0 + (r + 1) * cw - pad], fill=col)
    wobble_line(d, [(x0 - 4, y0 - 4), (x1 + 4, y0 - 4), (x1 + 4, y0 + n * cw + 4), (x0 - 4, y0 + n * cw + 4), (x0 - 4, y0 - 4)], INK, 4, seed=2)


def descent(im, d, box):
    x0, y0, x1, y1 = box
    pts = []
    for i in range(60):
        t = i / 59
        x = x0 + t * (x1 - x0)
        y = y0 + 20 + (1 - math.exp(-((t - 0.62) ** 2) / 0.05)) * (y1 - y0 - 60)
        pts.append((x, y))
    wobble_line(d, pts, (60, 120, 220), 7, seed=5)
    ball = [(0.08, 230, 80, 60), (0.28, 250, 150, 40), (0.45, 250, 200, 40), (0.58, 60, 160, 80)]
    for t, r, g, b in ball:
        i = int(t * 59)
        x, y = pts[i]
        d.ellipse([x - 13, y - 26, x + 13, y], fill=(r, g, b), outline=INK, width=3)
    for (ax, ay), (bx, by) in zip([pts[int(t * 59)] for t, *_ in ball][:-1], [pts[int(t * 59)] for t, *_ in ball][1:]):
        d.arc([ax, ay - 70, bx, ay - 10], 200, 340, fill=INK, width=2)


def graph(im, d, box):
    x0, y0, x1, y1 = box
    rnd = random.Random(7)
    nodes = [(x0 + rnd.uniform(0.1, 0.9) * (x1 - x0), y0 + rnd.uniform(0.1, 0.9) * (y1 - y0)) for _ in range(8)]
    nodes[0] = ((x0 + x1) / 2, (y0 + y1) / 2)
    edges = [(0, i) for i in range(1, 8)] + [(1, 2), (3, 4), (5, 6), (2, 7)]
    for a, b in edges:
        wobble_line(d, [nodes[a], nodes[b]], (90, 90, 100), 4, seed=a * 10 + b)
    cols = [(230, 80, 60), (250, 180, 40), (60, 160, 80), (60, 120, 220), (160, 90, 210)]
    for i, (x, y) in enumerate(nodes):
        r = 26 if i == 0 else 16
        d.ellipse([x - r, y - r, x + r, y + r], fill=cols[i % len(cols)], outline=INK, width=3)


def liquid(im, d, box):
    x0, y0, x1, y1 = box
    cols = [(60, 120, 220), (60, 160, 80), (230, 80, 60)]
    for k, c in enumerate(cols):
        tau = 0.08 + k * 0.12
        pts = []
        for i in range(80):
            t = i / 79
            v = 1 - math.exp(-t / tau) if t < 0.5 else (1 - math.exp(-0.5 / tau)) * math.exp(-(t - 0.5) / tau)
            pts.append((x0 + t * (x1 - x0), y1 - 20 - v * (y1 - y0 - 60)))
        wobble_line(d, pts, c, 6, seed=k + 20)
    d.text((x1 - 70, y0), 'τ', font=font(INTER_XB, 46), fill=INK)


# ------------------------------------------------------------------ notebook covers (409 x 512)
def notebook(name, n, title, sub, items, foot):
    w, h = 409, 512
    im = Image.new('RGB', (w, h), PAPER)
    d = ImageDraw.Draw(im)
    fm = font(MONO, 11)
    header_strip(d, w, f'({n})', 'notes', fm)
    d.line([(22, 40), (w - 22, 40)], fill=BLUE, width=2)
    y = headline(d, (22, 52), title, font(INTER_XB, 44), fill=BLUE, lead=0.98)
    d.text((22, y + 8), sub, font=font(INTER, 14), fill=BLUE)
    y += 44
    for i, it in enumerate(items):
        d.line([(22, y), (w - 22, y)], fill=BLUE, width=1)
        d.text((22, y + 8), f'({i + 1})', font=fm, fill=BLUE)
        d.text((60, y + 6), it, font=font(INTER_B, 14), fill=BLUE)
        y += 34
    d.line([(22, y), (w - 22, y)], fill=BLUE, width=1)
    halftone(d, (22, y + 20, w - 22, h - 50), BLUE, step=13, seed=n)
    d.line([(22, h - 40), (w - 22, h - 40)], fill=BLUE, width=2)
    d.text((22, h - 32), foot, font=fm, fill=BLUE)
    save(im, name)


# ------------------------------------------------------------------ posters
def poster_ship():
    w, h = 819, 1024
    im = Image.new('RGB', (w, h), PAPER)
    d = ImageDraw.Draw(im)
    fm = font(MONO, 18)
    header_strip(d, w, 'aditya ranjan', '2026', fm)
    d.line([(30, 52), (w - 30, 52)], fill=BLUE, width=3)
    y = headline(d, (30, 72), ['I BUILD', 'AI SYSTEMS', 'THAT SHIP.'], font(INTER_XB, 112), fill=BLUE, lead=0.96)
    d.line([(30, y + 18), (w - 30, y + 18)], fill=BLUE, width=3)
    d.text((30, y + 30), 'RETRIEVE. REASON. SHIP. REPEAT.', font=font(INTER_B, 26), fill=BLUE)
    halftone(d, (30, y + 100, w - 30, h - 70), BLUE, step=22)
    d.line([(30, h - 56), (w - 30, h - 56)], fill=BLUE, width=3)
    d.text((30, h - 44), 'AI/ML ENGINEER & BUILDER', font=fm, fill=BLUE)
    save(im, 'poster-ship')


def poster_ar():
    w, h = 724, 1024
    im = Image.new('RGB', (w, h), NAVY)
    d = ImageDraw.Draw(im)
    rnd = random.Random(11)
    # a quiet field of connected nodes
    pts = [(rnd.uniform(30, w - 30), rnd.uniform(40, h - 40)) for _ in range(70)]
    for i, (x, y) in enumerate(pts):
        for (u, v) in pts[i + 1:]:
            dd = math.hypot(x - u, y - v)
            if dd < 120:
                a = int(90 * (1 - dd / 120))
                d.line([(x, y), (u, v)], fill=(40 + a // 2, 70 + a // 2, 150 + a // 2), width=1)
    for x, y in pts:
        d.ellipse([x - 3, y - 3, x + 3, y + 3], fill=(130, 170, 255))
    # the portrait, framed, where the monogram used to be (a soft blue glow behind it, like the old lettering)
    photo = Image.open(PHOTO).convert('RGB')
    px0, py0, px1, py1 = 92, 70, w - 92, 650
    bw, bh = px1 - px0, py1 - py0
    sw = photo.width; sh = round(sw * bh / bw)          # crop the full width, from just above the head down
    top = min(max(0, round(photo.height * 0.03)), photo.height - sh)
    photo = photo.crop((0, top, sw, top + sh)).resize((bw, bh), Image.LANCZOS)
    glow = Image.new('L', (w, h), 0)
    ImageDraw.Draw(glow).rectangle([px0 - 6, py0 - 6, px1 + 6, py1 + 6], fill=200)
    glow = glow.filter(ImageFilter.GaussianBlur(26))
    im.paste(Image.new('RGB', (w, h), (90, 140, 255)), (0, 0), glow)
    im.paste(photo, (px0, py0))
    d = ImageDraw.Draw(im)
    d.rectangle([px0 - 8, py0 - 8, px1 + 7, py1 + 7], outline=(245, 247, 255), width=8)
    f2 = font(INTER_B, 40)
    t2 = 'ADITYA RANJAN'
    d.text(((w - d.textlength(t2, font=f2)) / 2, 680), t2, font=f2, fill=(220, 230, 255))
    f3 = font(MONO, 22)
    t3 = 'AI / ML ENGINEER & BUILDER'
    d.text(((w - d.textlength(t3, font=f3)) / 2, 738), t3, font=f3, fill=(150, 180, 255))
    d.rectangle([22, 22, w - 22, h - 22], outline=(80, 110, 200), width=2)
    save(im, 'poster-ar')


def poster_whisper():
    w, h = 819, 1024
    im = grid_paper(w, h, 40)
    d = ImageDraw.Draw(im)
    header_strip(d, w, 'temporal risk radar', '1/1', font(MONO, 18))
    y = headline(d, (34, 70), ['Catch the', 'whisper', 'before it\'s', 'a fire.'], font(INTER_XB, 96))
    cx, cy, r = w - 220, h - 260, 150
    for k in range(4, 0, -1):
        rr = r * k / 4
        d.ellipse([cx - rr, cy - rr, cx + rr, cy + rr], outline=(60, 160, 80), width=4)
    wobble_line(d, [(cx, cy), (cx + r * 0.8, cy - r * 0.6)], (60, 160, 80), 8, seed=3)
    d.ellipse([cx + 60 - 14, cy - 90 - 14, cx + 60 + 14, cy - 90 + 14], fill=(250, 180, 40), outline=INK, width=3)
    d.ellipse([cx - 100 - 10, cy + 40 - 10, cx - 100 + 10, cy + 40 + 10], fill=(230, 80, 60), outline=INK, width=3)
    f = font(INTER, 22)
    yy = h - 150
    for ln in ['Weak signals, over time,', 'turned into an early warning.']:
        d.text((34, yy), ln, font=f, fill=INK)
        yy += 30
    save(im, 'poster-whisper')


if __name__ == '__main__':
    sketch('draw-neuron', ['A neuron.'], ['Weigh the inputs, add them up,', 'decide. Then do it a billion times.'], neuron, 1)
    sketch('draw-attention', ['Attention.'], ['Every token looks at every other', 'token, and picks what matters.'], attention, 2)
    sketch('draw-descent', ['Gradient', 'descent.'], ['Take a small step downhill.', 'Repeat until the loss stops moving.'], descent, 3)
    sketch('draw-graph', ['A knowledge', 'graph.'], ['Things, and how they connect.', 'Signals travel along the edges.'], graph, 4)
    sketch('draw-liquid', ['Liquid time', 'constants.'], ['Neurons that change how fast', 'they react, as the input changes.'], liquid, 5)
    notebook('mag-retrieve', 1, ['RETRIEVE,', 'THEN', 'GENERATE.'], 'Notes on RAG.', ['CHUNK THE DOCUMENTS', 'EMBED AND INDEX', 'RETRIEVE, GROUND, ANSWER'], 'notes / rag')
    notebook('mag-local', 2, ['RUNS', 'OFFLINE.'], 'Local models, no API calls.', ['PICK A LOCAL MODEL', 'KEEP DATA IN THE NETWORK', 'TEST WITH REAL QUESTIONS'], 'notes / local llms')
    notebook('mag-ship', 3, ['SHIP', 'IT.'], 'Done beats perfect.', ['MAKE IT WORK', 'MAKE IT CLEAR', 'PUT IT IN FRONT OF PEOPLE'], 'notes / building')
    poster_ship()
    poster_ar()
    poster_whisper()
    print('art written to', TEX, 'and', ART)
