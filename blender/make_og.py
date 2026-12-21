"""Link-preview images (Open Graph / Twitter): og.png and room/og.jpg, 1200x630.

Built from the room's loading poster (room/poster.jpg) with the name and title over a dark gradient.
Run after the room renders change: python3 blender/make_og.py
"""
import os
from PIL import Image, ImageDraw, ImageFont

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
XB = '/usr/share/fonts/opentype/inter/InterDisplay-ExtraBold.otf'
B = '/usr/share/fonts/opentype/inter/Inter-Bold.otf'
R = '/usr/share/fonts/opentype/inter/Inter-Regular.otf'
M = '/usr/share/fonts/truetype/jetbrains-mono/JetBrainsMono-Bold.ttf'

W, H = 1200, 630
bg = Image.open(os.path.join(ROOT, 'room', 'poster.jpg')).convert('RGB')
bw, bh = bg.size
th = int(bw * H / W)
top = int((bh - th) * 0.35)      # a little above centre, so the wall art and the desk both show
bg = bg.crop((0, top, bw, top + th)).resize((W, H), Image.LANCZOS)
dark = Image.new('RGB', (W, H), (8, 10, 22))
grad = Image.linear_gradient('L').rotate(90).resize((W, H))      # dark on the left, where the text goes
grad = Image.eval(grad, lambda v: int(235 - v * 0.75))
im = Image.composite(dark, bg, grad)
d = ImageDraw.Draw(im)
d.text((64, 150), 'Aditya Ranjan', font=ImageFont.truetype(XB, 84), fill=(245, 247, 255))
d.text((66, 258), 'AI/ML Engineer & Builder', font=ImageFont.truetype(B, 40), fill=(255, 190, 110))
d.text((66, 326), 'I build AI systems that ship.', font=ImageFont.truetype(R, 30), fill=(220, 226, 240))
d.text((66, 500), 'RAG · LLMs · Applied ML · Bhubaneswar, India', font=ImageFont.truetype(M, 22), fill=(170, 185, 215))
d.rounded_rectangle((64, 90, 64 + 170, 90 + 40), radius=20, fill=(60, 150, 60))      # a small XP-style start pill
d.text((84, 96), 'start ›', font=ImageFont.truetype(B, 24), fill=(255, 255, 255))
im.save(os.path.join(ROOT, 'og.png'), optimize=True)
im.save(os.path.join(ROOT, 'room', 'og.jpg'), quality=88, optimize=True, progressive=True)
print('wrote og.png and room/og.jpg')
