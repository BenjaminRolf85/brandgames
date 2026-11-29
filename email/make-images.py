# Images of the invitation e-mail (email/advent-invite.mjs), as PNG so that Outlook shows them too
# (no WebP there) and with their round shape baked in (Outlook ignores border-radius on images).
# Needs Pillow (with WebP support), which the site itself does not use:  pip install Pillow
# Run from the repository root:  python3 -I email/make-images.py
# The two screenshots (fairy lights, calendar doors) come from email/capture.mjs (needs Playwright).
import re, sys
from pathlib import Path
try:
    from PIL import Image, ImageDraw
except ImportError:
    sys.exit('make-images.py needs Pillow: pip install Pillow')

ROOT = Path(__file__).resolve().parent.parent
ASSETS = ROOT / 'public' / 'assets'
OUT = ROOT / 'public' / 'mail' / 'img'
OUT.mkdir(parents=True, exist_ok=True)

def tokens():
    """The palette primitives (--p-*) from the design tokens, so the e-mail uses the same colors."""
    css = (ROOT / 'public' / 'css' / 'tokens.css').read_text(encoding='utf-8')
    return dict(re.findall(r'--(p-[a-z0-9-]+):\s*(#[0-9a-fA-F]{6})', css))

P = tokens()
hexrgb = lambda h: tuple(int(h[i:i + 2], 16) for i in (1, 3, 5))

def coin(src, size=160, ring=P['p-gold-500'], ring_px=3):
    """A round coin with a thin gold ring on a transparent ground (drawn at 4x, then scaled down)."""
    big = size * 4
    im = Image.open(src).convert('RGBA').resize((big, big), Image.LANCZOS)
    mask = Image.new('L', (big, big), 0)
    ImageDraw.Draw(mask).ellipse((0, 0, big - 1, big - 1), fill=255)
    out = Image.new('RGBA', (big, big), (0, 0, 0, 0))
    out.paste(im, (0, 0), mask)
    w = ring_px * 4
    ImageDraw.Draw(out).ellipse((w // 2, w // 2, big - 1 - w // 2, big - 1 - w // 2), outline=hexrgb(ring) + (255,), width=w)
    return out.resize((size, size), Image.LANCZOS)

def save(im, name):
    path = OUT / name
    im.save(path, optimize=True)
    print(f'{name}: {im.size[0]}x{im.size[1]}, {path.stat().st_size // 1024} KB')

# the games for our clients, in the order of the landing page
for key in ['bike', 'roast', 'bricks', 'green', 'dock', 'pinball', 'summit', 'lineage', 'cars']:
    save(coin(ASSETS / 'cards' / f'{key}.webp'), f'coin-{key}.png')

# the logo, round already
save(Image.open(ASSETS / 'echomotion-logo.png').convert('RGBA').resize((96, 96), Image.LANCZOS), 'logo.png')

# Echo, Santa and the tree (transparent), for the Christmas greeting at the end
art = Image.open(ASSETS / 'xmas-hero.webp').convert('RGBA')
art = art.resize((720, round(art.size[1] * 720 / art.size[0])), Image.LANCZOS)
save(art.quantize(colors=256, method=Image.Quantize.FASTOCTREE, dither=Image.Dither.FLOYDSTEINBERG).convert('RGBA') if '--small' in sys.argv else art, 'greeting.png')

# The two screenshots of email/capture.mjs: the doors as a JPEG at twice the e-mail width (a
# screenshot as PNG is far too heavy for an e-mail), the lights cropped to the bulbs.
shot = OUT / 'doors.png'
if shot.exists():
    im = Image.open(shot).convert('RGB')
    im = im.resize((1040, round(im.size[1] * 1040 / im.size[0])), Image.LANCZOS)
    im.save(OUT / 'doors.jpg', quality=82, optimize=True, progressive=True)
    shot.unlink()
    print(f'doors.jpg: {im.size[0]}x{im.size[1]}, {(OUT / "doors.jpg").stat().st_size // 1024} KB')
lights = OUT / 'lights.png'
if lights.exists():
    im = Image.open(lights).convert('RGBA')
    box = im.getchannel('A').point(lambda a: 255 if a > 8 else 0).getbbox()
    if box and box[3] < im.size[1] - 2:
        im = im.crop((0, 0, im.size[0], min(im.size[1], box[3] + 4)))
        im.save(lights, optimize=True)
    print(f'lights.png: {im.size[0]}x{im.size[1]}, {lights.stat().st_size // 1024} KB')
