#!/usr/bin/env python3
"""Generate crisp supersampled PWA icons, Android launcher icons, and studio product illustrations."""

import math
from pathlib import Path
from PIL import Image, ImageDraw, ImageFilter

ROOT = Path(__file__).resolve().parent.parent
ICONS_DIR = ROOT / "public" / "assets" / "icons"
IMG_DIR = ROOT / "public" / "assets" / "img"
ANDROID_RES = ROOT / "android" / "res"

BG_DARK = (18, 31, 39, 255)        # #121f27
CREAM = (245, 241, 235, 255)       # #f5f1eb
CREAM_RING = (245, 241, 235, 48)
STUDIO_BG = (247, 244, 239, 255)   # #f7f4ef
ACCENT = (224, 82, 45, 255)        # #e0522d
ACCENT_SOFT = (240, 128, 96, 255)
SLATE = (74, 87, 96, 255)
SLATE_LIGHT = (140, 152, 160, 255)
NAVY = (28, 48, 68, 255)
SAND = (206, 190, 168, 255)
WHITE = (255, 255, 255, 255)
OFF_WHITE = (239, 235, 228, 255)
SHADOW_COLOR = (18, 31, 39, 36)


def draw_brand_icon(size: int, maskable: bool = False, rounded: bool = True) -> Image.Image:
    scale = 4
    s = size * scale
    img = Image.new("RGBA", (s, s), (0, 0, 0, 0) if (rounded and not maskable) else BG_DARK)
    draw = ImageDraw.Draw(img)

    if maskable or not rounded:
        draw.rectangle([0, 0, s, s], fill=BG_DARK)
    else:
        radius = int(s * 0.23)
        draw.rounded_rectangle([0, 0, s - 1, s - 1], radius=radius, fill=BG_DARK)

    # Subtle cream inner ring
    ring_pad = int(s * (0.14 if maskable else 0.11))
    ring_w = max(2, int(s * 0.012))
    subtle_ring = (245, 241, 235, 32)
    if maskable or not rounded:
        draw.ellipse([ring_pad, ring_pad, s - ring_pad, s - ring_pad], outline=subtle_ring, width=ring_w)
    else:
        ring_r = int(s * 0.16)
        draw.rounded_rectangle([ring_pad, ring_pad, s - ring_pad, s - ring_pad], radius=ring_r, outline=subtle_ring, width=ring_w)

    # Bold coral-orange north-east arrow (↗)
    if maskable:
        p_bl = (int(s * 0.34), int(s * 0.66))
        p_tr = (int(s * 0.66), int(s * 0.34))
        arm = int(s * 0.22)
    else:
        p_bl = (int(s * 0.31), int(s * 0.69))
        p_tr = (int(s * 0.69), int(s * 0.31))
        arm = int(s * 0.26)

    lw = max(4, int(s * 0.095))
    r_cap = lw / 2

    def thick_line(a, b, color):
        draw.line([a, b], fill=color, width=lw)
        for pt in (a, b):
            draw.ellipse([pt[0] - r_cap, pt[1] - r_cap, pt[0] + r_cap, pt[1] + r_cap], fill=color)

    # Diagonal shaft + arrowheads (solid crisp mark)
    thick_line(p_bl, p_tr, ACCENT)
    thick_line((p_tr[0] - arm, p_tr[1]), p_tr, ACCENT)
    thick_line(p_tr, (p_tr[0], p_tr[1] + arm), ACCENT)

    out = img.resize((size, size), Image.Resampling.LANCZOS)
    return out


def new_studio_canvas():
    w, h = 1600, 1200  # 2x supersample -> 800x600
    base = Image.new("RGBA", (w, h), STUDIO_BG)
    return base, w, h


def add_shadow(canvas: Image.Image, box, blur=30, alpha=26):
    sh = Image.new("RGBA", canvas.size, (0, 0, 0, 0))
    sd = ImageDraw.Draw(sh)
    sd.ellipse(box, fill=(18, 31, 39, alpha))
    sh = sh.filter(ImageFilter.GaussianBlur(radius=blur))
    return Image.alpha_composite(canvas, sh)


def make_extension_cord():
    """Minimalist white 3-socket extension strip with coral power switch."""
    canvas, w, h = new_studio_canvas()
    canvas = add_shadow(canvas, [250, 740, 1350, 880], blur=34, alpha=42)
    draw = ImageDraw.Draw(canvas)

    # Thick curved braided cable exiting right side
    cable_pts = []
    for i in range(60):
        t = i / 59.0
        x = 1230 + t * 290
        y = 610 + math.sin(t * math.pi * 1.35) * 95 + t * 40
        cable_pts.append((x, y))
    draw.line(cable_pts, fill=(198, 193, 184, 255), width=36, joint="curve")
    draw.line(cable_pts, fill=(224, 220, 213, 255), width=18, joint="curve")

    # Strain relief collar
    draw.rounded_rectangle([1200, 582, 1266, 638], radius=16, fill=(212, 206, 198, 255))

    # Main angled strip body (clean front-top 3/4 view)
    body = [310, 445, 1225, 765]
    # Bottom bevel
    draw.rounded_rectangle([310, 495, 1225, 805], radius=68, fill=(218, 213, 205, 255))
    # Top face
    draw.rounded_rectangle(body, radius=68, fill=WHITE, outline=(227, 221, 212, 255), width=5)

    # Subtle recessed inner tray
    draw.rounded_rectangle([346, 480, 1189, 730], radius=50, fill=(248, 246, 242, 255), outline=(232, 227, 219, 255), width=3)

    # Coral power rocker switch on left
    draw.rounded_rectangle([386, 540, 474, 670], radius=18, fill=(230, 225, 216, 255))
    draw.rounded_rectangle([396, 550, 464, 660], radius=14, fill=ACCENT)
    # Indicator LED dot
    draw.ellipse([423, 514, 437, 528], fill=(31, 122, 76, 255))

    # 3 UK/KSA Type-G 3-pin sockets
    for cx in (615, 835, 1055):
        cy = 605
        draw.rounded_rectangle([cx - 86, cy - 84, cx + 86, cy + 84], radius=24, fill=WHITE, outline=(222, 216, 207, 255), width=4)
        # Top vertical earth slot
        draw.rounded_rectangle([cx - 12, cy - 52, cx + 12, cy - 10], radius=5, fill=BG_DARK)
        # Bottom left & right slots
        draw.rounded_rectangle([cx - 56, cy + 16, cx - 18, cy + 40], radius=5, fill=BG_DARK)
        draw.rounded_rectangle([cx + 18, cy + 16, cx + 56, cy + 40], radius=5, fill=BG_DARK)
        # Subtle shutter accent line
        draw.line([cx - 35, cy - 66, cx + 35, cy - 66], fill=(216, 210, 200, 255), width=3)

    # Minimal 3-pin plug hint tucked near top edge
    draw.rounded_rectangle([1345, 515, 1485, 650], radius=28, fill=(248, 246, 242, 255), outline=(215, 209, 200, 255), width=4)
    draw.ellipse([1402, 568, 1428, 594], fill=(210, 203, 193, 255))

    out = canvas.resize((800, 600), Image.Resampling.LANCZOS)
    out.save(IMG_DIR / "item-extension.png", "PNG", optimize=True)


def make_hand_grip():
    """Matte charcoal adjustable resistance hand grip strengthener with metallic spring."""
    canvas, w, h = new_studio_canvas()
    canvas = add_shadow(canvas, [420, 880, 1180, 995], blur=30, alpha=45)
    draw = ImageDraw.Draw(canvas)

    # Coiled steel spring at top apex
    spring_cx, spring_cy = 770, 325
    for i in range(6):
        r = 104 - i * 4
        offset = i * 4
        draw.arc([spring_cx - r + offset, spring_cy - r, spring_cx + r + offset, spring_cy + r], 145, 395, fill=(110, 118, 126, 255), width=18)
    for i in range(5):
        r = 96 - i * 4
        offset = i * 4
        draw.arc([spring_cx - r + offset, spring_cy - r, spring_cx + r + offset, spring_cy + r], 165, 375, fill=(196, 203, 209, 255), width=7)

    # Tension spring bar connecting left handle to dial
    draw.polygon([(635, 370), (685, 355), (890, 465), (860, 505)], fill=(150, 158, 166, 255))
    # Coral resistance adjustment dial
    draw.ellipse([835, 428, 935, 528], fill=ACCENT)
    draw.ellipse([858, 451, 912, 505], fill=(192, 62, 30, 255))
    draw.ellipse([873, 466, 897, 490], fill=CREAM)

    # Left handle (ergonomic contoured charcoal + coral grip strip)
    left_outer = [
        (690, 360), (605, 385), (535, 520), (490, 700), (485, 865),
        (545, 920), (630, 885), (655, 735), (695, 560), (725, 435)
    ]
    draw.polygon(left_outer, fill=BG_DARK)
    # Soft matte highlight
    draw.polygon([
        (612, 415), (558, 525), (518, 695), (515, 845), (552, 875),
        (585, 845), (595, 695), (635, 525)
    ], fill=(38, 56, 68, 255))
    # Contoured coral ergonomic rubber inlay
    for gy in (590, 645, 700, 755, 810):
        gx = int(532 - (gy - 590) * 0.08)
        draw.rounded_rectangle([gx, gy, gx + 78, gy + 24], radius=12, fill=ACCENT)

    # Right handle
    right_outer = [
        (845, 360), (930, 385), (1000, 520), (1055, 700), (1065, 865),
        (1005, 920), (920, 885), (890, 735), (850, 560), (815, 435)
    ]
    draw.polygon(right_outer, fill=BG_DARK)
    draw.polygon([
        (924, 415), (976, 525), (1024, 695), (1030, 845), (994, 875),
        (958, 845), (948, 695), (906, 525)
    ], fill=(38, 56, 68, 255))
    for gy in (590, 645, 700, 755, 810):
        gx = int(930 + (gy - 590) * 0.08)
        draw.rounded_rectangle([gx, gy, gx + 78, gy + 24], radius=12, fill=(56, 75, 88, 255))

    # Hinge pivot cap
    draw.ellipse([732, 336, 808, 412], fill=(42, 58, 68, 255), outline=(185, 193, 200, 255), width=6)
    draw.ellipse([755, 359, 785, 389], fill=(210, 216, 222, 255))

    out = canvas.resize((800, 600), Image.Resampling.LANCZOS)
    out.save(IMG_DIR / "item-handgrip.png", "PNG", optimize=True)


def make_thermal_set():
    """Neatly folded charcoal and slate thermal breathable base-layer set."""
    canvas, w, h = new_studio_canvas()
    canvas = add_shadow(canvas, [285, 800, 1315, 945], blur=36, alpha=45)
    draw = ImageDraw.Draw(canvas)

    # Bottom folded layer (slate thermal pants)
    draw.rounded_rectangle([355, 575, 1245, 865], radius=56, fill=(58, 72, 82, 255))
    # Subtle rib knit lines on bottom fold
    for x in range(410, 1190, 28):
        draw.line([(x, 605), (x, 840)], fill=(70, 86, 98, 255), width=4)
    # Waistband accent on bottom fold
    draw.rounded_rectangle([355, 625, 1245, 668], radius=12, fill=(36, 48, 56, 255))

    # Top folded layer (deep charcoal thermal top)
    draw.rounded_rectangle([405, 325, 1195, 635], radius=62, fill=BG_DARK)
    # Subtle rib texture
    for x in range(455, 1145, 26):
        draw.line([(x, 355), (x, 605)], fill=(29, 46, 56, 255), width=4)

    # Folded sleeve flap resting softly across top
    draw.rounded_rectangle([455, 385, 1145, 495], radius=34, fill=(28, 44, 54, 255), outline=(44, 62, 74, 255), width=4)

    # Crew neck cutout collar
    draw.ellipse([660, 285, 940, 415], fill=(24, 38, 48, 255), outline=(48, 66, 78, 255), width=8)
    draw.ellipse([685, 305, 915, 392], fill=(12, 22, 28, 255))

    # Minimalist woven brand tag accent inside collar
    draw.rounded_rectangle([770, 328, 830, 356], radius=6, fill=CREAM)
    draw.line([(784, 342), (816, 342)], fill=ACCENT, width=6)

    # Soft folded ribbon band securing the set
    draw.rounded_rectangle([758, 325, 842, 865], radius=12, fill=(238, 232, 222, 255))
    draw.line([(768, 325), (768, 865)], fill=(214, 206, 193, 255), width=3)
    draw.line([(832, 325), (832, 865)], fill=(214, 206, 193, 255), width=3)
    # Small coral dot badge on ribbon
    draw.ellipse([782, 575, 818, 611], fill=ACCENT)

    out = canvas.resize((800, 600), Image.Resampling.LANCZOS)
    out.save(IMG_DIR / "item-thermal.png", "PNG", optimize=True)


def make_socks_stack():
    """Neatly stacked 5-pair combed cotton crew socks in neutral palette."""
    canvas, w, h = new_studio_canvas()
    canvas = add_shadow(canvas, [280, 770, 1320, 925], blur=34, alpha=42)
    draw = ImageDraw.Draw(canvas)

    palette = [
        ((244, 240, 233, 255), (218, 211, 200, 255)),  # warm white
        ((198, 180, 158, 255), (170, 152, 130, 255)),  # sand
        ((122, 132, 140, 255), (96, 106, 114, 255)),   # slate grey
        ((32, 52, 72, 255), (22, 38, 54, 255)),        # navy
        ((22, 34, 42, 255), (14, 23, 29, 255)),        # charcoal
    ]

    for idx, (main_c, shade_c) in enumerate(palette):
        x0 = 325 + idx * 142
        y0 = 305 + (idx % 2) * 18
        sw = 325
        sh = 515

        # Shadow behind neighbor sock
        if idx > 0:
            draw.rounded_rectangle([x0 - 12, y0 + 18, x0 + sw - 12, y0 + sh + 12], radius=64, fill=(18, 31, 39, 24))

        # Sock vertical cuff body
        draw.rounded_rectangle([x0, y0, x0 + sw, y0 + sh], radius=68, fill=main_c, outline=shade_c, width=4)

        # Ribbed elastic cuff stripes at top
        cuff_h = 135
        for rx in range(x0 + 28, x0 + sw - 22, 22):
            draw.line([(rx, y0 + 24), (rx, y0 + cuff_h)], fill=shade_c, width=5)

        # Twin minimal athletic band at top on rightmost pair
        if idx == 4:
            draw.rectangle([x0 + 4, y0 + 68, x0 + sw - 4, y0 + 84], fill=ACCENT)
            draw.rectangle([x0 + 4, y0 + 96, x0 + sw - 4, y0 + 108], fill=CREAM)

        # Soft rounded heel curve accent
        draw.pieslice([x0 + 30, y0 + sh - 150, x0 + sw - 30, y0 + sh + 40], 195, 345, fill=shade_c)

    # Minimal paper kraft belly-band wrapping the 5-pack
    draw.rounded_rectangle([295, 515, 1305, 625], radius=18, fill=WHITE, outline=(224, 217, 206, 255), width=4)
    draw.rounded_rectangle([340, 548, 386, 594], radius=10, fill=BG_DARK)
    draw.line([(353, 581), (373, 561)], fill=ACCENT, width=6)
    # Clean minimalist bars representing count (no tiny fuzzy text)
    draw.rounded_rectangle([414, 556, 555, 568], radius=6, fill=BG_DARK)
    draw.rounded_rectangle([414, 580, 495, 590], radius=5, fill=SLATE_LIGHT)
    for dot_i in range(5):
        cx = 1145 + dot_i * 28
        col = palette[dot_i][0]
        draw.ellipse([cx - 9, 561, cx + 9, 579], fill=col, outline=(200, 194, 185, 255), width=2)

    out = canvas.resize((800, 600), Image.Resampling.LANCZOS)
    out.save(IMG_DIR / "item-socks.png", "PNG", optimize=True)


def make_airfryer():
    """Modern matte-charcoal digital touchscreen air fryer with warm glowing window."""
    canvas, w, h = new_studio_canvas()
    canvas = add_shadow(canvas, [410, 915, 1190, 1025], blur=34, alpha=48)
    draw = ImageDraw.Draw(canvas)

    # Rear slight top curve body
    draw.rounded_rectangle([475, 195, 1125, 955], radius=130, fill=(24, 36, 44, 255))
    # Subtle side highlight
    draw.rounded_rectangle([498, 220, 560, 920], radius=34, fill=(44, 60, 72, 255))
    draw.rounded_rectangle([1040, 220, 1102, 920], radius=34, fill=(14, 22, 28, 255))

    # Top gloss angled touchscreen panel
    draw.rounded_rectangle([540, 225, 1060, 415], radius=72, fill=(14, 23, 29, 255), outline=(56, 72, 84, 255), width=4)
    # Glowing coral power icon + crisp LED digits
    draw.ellipse([770, 260, 830, 320], outline=ACCENT, width=8)
    draw.line([(800, 250), (800, 285)], fill=ACCENT, width=8)
    # Preset indicator dots
    for i, dx in enumerate((-170, -110, -50, 50, 110, 170)):
        col = ACCENT if i == 1 else (165, 180, 192, 255)
        draw.ellipse([800 + dx - 11, 345, 800 + dx + 11, 367], fill=col)

    # Pull-out basket seam
    draw.line([(475, 468), (1125, 468)], fill=(10, 16, 20, 255), width=10)

    # Lower basket face
    draw.rounded_rectangle([495, 488, 1105, 935], radius=95, fill=(30, 44, 54, 255), outline=(52, 68, 80, 255), width=4)

    # Warm glowing transparent cooking window
    draw.rounded_rectangle([580, 575, 1020, 805], radius=48, fill=(28, 20, 14, 255), outline=(72, 84, 94, 255), width=6)
    draw.rounded_rectangle([600, 595, 1000, 785], radius=38, fill=(214, 134, 54, 255))
    # Inner golden gradient bands / warm reflection
    draw.rounded_rectangle([600, 595, 1000, 675], radius=36, fill=(242, 174, 86, 255))
    draw.rounded_rectangle([600, 730, 1000, 785], radius=32, fill=(154, 84, 28, 255))
    # Subtle glass glint
    draw.polygon([(645, 610), (725, 610), (670, 770), (618, 770)], fill=(255, 240, 214, 70))

    # Brushed steel horizontal handle over window
    draw.rounded_rectangle([635, 832, 965, 892], radius=30, fill=(18, 27, 34, 255))
    draw.rounded_rectangle([648, 840, 952, 874], radius=18, fill=(208, 204, 196, 255))
    draw.rounded_rectangle([658, 845, 942, 858], radius=8, fill=(242, 239, 232, 255))

    out = canvas.resize((800, 600), Image.Resampling.LANCZOS)
    out.save(IMG_DIR / "item-airfryer.png", "PNG", optimize=True)


def make_coffeemaker():
    """Sleek charcoal-and-steel 1.2L drip coffee maker with glass carafe."""
    canvas, w, h = new_studio_canvas()
    canvas = add_shadow(canvas, [425, 915, 1175, 1020], blur=32, alpha=46)
    draw = ImageDraw.Draw(canvas)

    # Tall rear water tower body
    draw.rounded_rectangle([475, 195, 1075, 945], radius=70, fill=(24, 36, 44, 255))
    # Brushed stainless steel side vertical accent
    draw.rounded_rectangle([475, 245, 595, 875], radius=42, fill=(198, 202, 204, 255))
    draw.rounded_rectangle([502, 265, 540, 855], radius=18, fill=(230, 232, 232, 255))
    # Water level clear gauge on side
    draw.rounded_rectangle([545, 340, 578, 725], radius=14, fill=(138, 196, 224, 255), outline=(92, 110, 122, 255), width=3)
    for gy in range(380, 700, 55):
        draw.line([(550, gy), (572, gy)], fill=WHITE, width=4)

    # Top brew head overhang
    draw.rounded_rectangle([590, 205, 1115, 455], radius=48, fill=(32, 46, 56, 255), outline=(62, 78, 90, 255), width=4)
    # Brushed steel brew face plate
    draw.rounded_rectangle([620, 245, 1090, 380], radius=24, fill=(214, 216, 214, 255))
    draw.rounded_rectangle([638, 262, 1072, 310], radius=12, fill=(238, 240, 238, 255))
    # Bottom power switch with coral LED
    draw.rounded_rectangle([640, 878, 725, 922], radius=16, fill=ACCENT)
    draw.ellipse([745, 892, 763, 910], fill=(255, 196, 120, 255))

    # Warm heating plate base
    draw.rounded_rectangle([585, 870, 1110, 950], radius=34, fill=(16, 24, 30, 255))
    draw.rectangle([675, 868, 1020, 886], fill=(64, 72, 78, 255))

    # Glass carafe handle
    draw.arc([955, 535, 1170, 805], 270, 90, fill=(20, 30, 38, 255), width=38)

    # Glass carafe body
    draw.rounded_rectangle([665, 515, 1025, 868], radius=78, fill=(238, 244, 246, 200), outline=(176, 192, 202, 255), width=6)
    # Rich brewed coffee fill inside carafe
    draw.rounded_rectangle([675, 620, 1015, 858], radius=68, fill=(58, 32, 20, 255))
    # Warm crema highlight line on coffee surface
    draw.rounded_rectangle([692, 620, 998, 646], radius=12, fill=(108, 64, 38, 255))
    # Vertical glass reflection
    draw.rounded_rectangle([715, 540, 748, 825], radius=16, fill=(255, 255, 255, 95))
    # Carafe hinged lid + collar
    draw.rounded_rectangle([655, 490, 1035, 540], radius=22, fill=(22, 32, 40, 255))
    draw.rounded_rectangle([785, 456, 860, 496], radius=14, fill=(182, 186, 190, 255))

    out = canvas.resize((800, 600), Image.Resampling.LANCZOS)
    out.save(IMG_DIR / "item-coffeemaker.png", "PNG", optimize=True)


def make_powerbank():
    """Slim matte-navy 10,000mAh portable power bank with braided USB-C cable."""
    canvas, w, h = new_studio_canvas()
    canvas = add_shadow(canvas, [405, 885, 1210, 995], blur=34, alpha=48)
    draw = ImageDraw.Draw(canvas)

    # Subtle curved charging cable peeking from right top port
    pts = []
    for i in range(50):
        t = i / 49.0
        x = 1090 + t * 235
        y = 385 - math.sin(t * math.pi * 0.9) * 110 + t * 320
        pts.append((x, y))
    draw.line(pts, fill=ACCENT, width=22, joint="curve")
    draw.line(pts, fill=ACCENT_SOFT, width=8, joint="curve")

    # Depth edge (3/4 thickness)
    draw.rounded_rectangle([515, 235, 1095, 920], radius=68, fill=(12, 20, 26, 255))
    # Front matte body
    draw.rounded_rectangle([490, 215, 1065, 900], radius=68, fill=(24, 38, 48, 255), outline=(56, 74, 88, 255), width=5)

    # Subtle vertical texture stripes along right half
    for sx in range(545, 1010, 26):
        draw.line([(sx, 275), (sx, 845)], fill=(32, 48, 60, 255), width=4)

    # Smooth top cap strip
    draw.rounded_rectangle([515, 235, 1040, 345], radius=48, fill=(32, 48, 62, 255))
    # Minimal port edge indicators on top
    draw.rounded_rectangle([620, 224, 710, 240], radius=6, fill=(12, 18, 24, 255))
    draw.rounded_rectangle([745, 224, 835, 240], radius=6, fill=(12, 18, 24, 255))
    draw.rounded_rectangle([870, 224, 925, 240], radius=6, fill=ACCENT)

    # Iconic 4-dot glowing LED battery wheel button on top-left corner
    draw.ellipse([555, 290, 625, 360], fill=(16, 26, 34, 255), outline=(66, 86, 100, 255), width=4)
    for dy in (-14, 0, 14):
        draw.ellipse([585, 321 + dy, 595, 331 + dy], fill=(116, 224, 255, 255))
    draw.ellipse([571, 321, 581, 331], fill=(116, 224, 255, 255))

    # Minimal clean brand bar accent in bottom-center
    draw.rounded_rectangle([690, 745, 865, 765], radius=10, fill=(224, 230, 236, 210))
    draw.rounded_rectangle([730, 785, 825, 799], radius=7, fill=ACCENT)

    out = canvas.resize((800, 600), Image.Resampling.LANCZOS)
    out.save(IMG_DIR / "item-powerbank.png", "PNG", optimize=True)


def make_inflator():
    """Compact digital portable car tire inflator with LED screen and air hose."""
    canvas, w, h = new_studio_canvas()
    canvas = add_shadow(canvas, [405, 905, 1185, 1010], blur=34, alpha=48)
    draw = ImageDraw.Draw(canvas)

    # Braided black air hose looping neatly out from top right
    hose_pts = []
    for i in range(60):
        t = i / 59.0
        angle = math.pi * 1.15 - t * math.pi * 1.35
        x = 975 + math.cos(angle) * 215
        y = 395 - math.sin(angle) * 215
        hose_pts.append((x, y))
    draw.line(hose_pts, fill=(36, 46, 54, 255), width=32, joint="curve")
    draw.line(hose_pts, fill=(76, 88, 98, 255), width=10, joint="curve")
    # Brass valve nozzle tip
    tx, ty = hose_pts[-1]
    draw.rounded_rectangle([tx - 24, ty - 22, tx + 24, ty + 34], radius=10, fill=(208, 174, 88, 255), outline=(146, 118, 48, 255), width=3)

    # Top nozzle collar
    draw.rounded_rectangle([740, 175, 830, 235], radius=14, fill=(140, 152, 160, 255))

    # Main rectangular ergonomic body
    draw.rounded_rectangle([545, 225, 1055, 935], radius=82, fill=(18, 28, 36, 255))
    draw.rounded_rectangle([525, 215, 1030, 920], radius=82, fill=(28, 42, 52, 255), outline=(64, 80, 94, 255), width=5)

    # High-contrast glowing digital PSI display panel
    draw.rounded_rectangle([590, 285, 965, 515], radius=36, fill=(10, 16, 22, 255), outline=(56, 72, 84, 255), width=4)
    # Minimal glowing numeric bars ("35") + PSI bar
    draw.rounded_rectangle([675, 345, 760, 368], radius=8, fill=(242, 248, 252, 255))
    draw.rounded_rectangle([736, 355, 760, 445], radius=8, fill=(242, 248, 252, 255))
    draw.rounded_rectangle([682, 392, 756, 412], radius=8, fill=(242, 248, 252, 255))
    draw.rounded_rectangle([675, 432, 760, 455], radius=8, fill=(242, 248, 252, 255))

    draw.rounded_rectangle([795, 345, 880, 368], radius=8, fill=(242, 248, 252, 255))
    draw.rounded_rectangle([795, 352, 819, 405], radius=8, fill=(242, 248, 252, 255))
    draw.rounded_rectangle([795, 392, 880, 412], radius=8, fill=(242, 248, 252, 255))
    draw.rounded_rectangle([856, 398, 880, 448], radius=8, fill=(242, 248, 252, 255))
    draw.rounded_rectangle([795, 432, 880, 455], radius=8, fill=(242, 248, 252, 255))
    # Green ready bar + accent dot
    draw.rounded_rectangle([640, 475, 815, 488], radius=6, fill=(63, 185, 122, 255))
    draw.rounded_rectangle([835, 475, 915, 488], radius=6, fill=ACCENT)

    # Circular control dial with coral start button
    draw.ellipse([660, 560, 895, 795], fill=(20, 30, 38, 255), outline=(72, 88, 100, 255), width=6)
    draw.ellipse([725, 625, 830, 730], fill=ACCENT)
    draw.ellipse([763, 663, 792, 692], fill=WHITE)
    # Plus / minus dots on dial
    draw.line([(777, 582), (777, 606)], fill=CREAM, width=6)
    draw.line([(765, 594), (789, 594)], fill=CREAM, width=6)
    draw.line([(765, 762), (789, 762)], fill=CREAM, width=6)

    # Side cooling vents near bottom
    for vy in range(825, 875, 16):
        draw.rounded_rectangle([615, vy, 940, vy + 7], radius=3, fill=(14, 22, 28, 255))

    out = canvas.resize((800, 600), Image.Resampling.LANCZOS)
    out.save(IMG_DIR / "item-inflator.png", "PNG", optimize=True)


def main():
    ICONS_DIR.mkdir(parents=True, exist_ok=True)
    IMG_DIR.mkdir(parents=True, exist_ok=True)

    # PWA & iOS icons
    draw_brand_icon(192, maskable=False, rounded=True).save(ICONS_DIR / "icon-192.png", "PNG", optimize=True)
    draw_brand_icon(512, maskable=False, rounded=True).save(ICONS_DIR / "icon-512.png", "PNG", optimize=True)
    draw_brand_icon(512, maskable=True, rounded=False).save(ICONS_DIR / "icon-maskable-512.png", "PNG", optimize=True)
    draw_brand_icon(180, maskable=False, rounded=False).save(ICONS_DIR / "apple-touch-icon.png", "PNG", optimize=True)

    # Android mipmap icons
    densities = {
        "mipmap-mdpi": 48,
        "mipmap-hdpi": 72,
        "mipmap-xhdpi": 96,
        "mipmap-xxhdpi": 144,
        "mipmap-xxxhdpi": 192,
    }
    for folder, px in densities.items():
        target_dir = ANDROID_RES / folder
        target_dir.mkdir(parents=True, exist_ok=True)
        draw_brand_icon(px, maskable=False, rounded=True).save(target_dir / "ic_launcher.png", "PNG", optimize=True)

    # Studio product illustrations
    make_extension_cord()
    make_hand_grip()
    make_thermal_set()
    make_socks_stack()
    make_airfryer()
    make_coffeemaker()
    make_powerbank()
    make_inflator()
    print("Generated all icons and studio product images successfully.")


if __name__ == "__main__":
    main()
