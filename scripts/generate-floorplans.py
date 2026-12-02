"""
Generates architectural floor-plan PNGs from data/projects.json.
Each drawing uses the numbers in the JSON (overall size, living, master, balcony, kitchen).

  pip install pillow
  python scripts/generate-floorplans.py src/data/projects.json public/images

Optional 3rd argument filters, e.g.  ... public/images imperial-heights
"""
import json, re, math, sys, os
from PIL import Image, ImageDraw, ImageFont

S = 2                      # supersample factor
FW, FH = 2000, 1500        # final px
FONT_CANDIDATES = {
    "serif":  ["/usr/share/fonts/truetype/dejavu/DejaVuSerif.ttf", "C:/Windows/Fonts/georgia.ttf", "C:/Windows/Fonts/times.ttf",
               "/System/Library/Fonts/Supplemental/Georgia.ttf", "/Library/Fonts/Georgia.ttf"],
    "serifb": ["/usr/share/fonts/truetype/dejavu/DejaVuSerif-Bold.ttf", "C:/Windows/Fonts/georgiab.ttf", "C:/Windows/Fonts/timesbd.ttf",
               "/System/Library/Fonts/Supplemental/Georgia Bold.ttf", "/Library/Fonts/Georgia Bold.ttf"],
    "mono":   ["/usr/share/fonts/truetype/dejavu/DejaVuSansMono.ttf", "C:/Windows/Fonts/consola.ttf", "C:/Windows/Fonts/cour.ttf",
               "/System/Library/Fonts/Menlo.ttc", "/System/Library/Fonts/Courier.ttc"],
    "sans":   ["/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf", "C:/Windows/Fonts/arial.ttf", "/System/Library/Fonts/Helvetica.ttc"],
    "sansb":  ["/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf", "C:/Windows/Fonts/arialbd.ttf", "/System/Library/Fonts/Helvetica.ttc"],
}
def _find(kind):
    for p in FONT_CANDIDATES[kind]:
        if os.path.exists(p):
            return p
    raise SystemExit("No usable font found for '%s'. Edit FONT_CANDIDATES in this file." % kind)
FONTS = {k: _find(k) for k in FONT_CANDIDATES}
_fc = {}
def font(kind, size):
    k = (kind, int(size))
    if k not in _fc:
        _fc[k] = ImageFont.truetype(FONTS[kind], int(size))
    return _fc[k]

THEMES = {
    "paper": dict(bg=(247, 243, 234), grid=(232, 226, 211), wall=(10, 22, 40), line=(31, 58, 95),
                  furn=(255, 255, 255), text=(10, 22, 40), dim=(150, 112, 48), accent=(184, 146, 74),
                  floors=dict(bed=(241, 235, 222), living=(244, 239, 228), wet=(222, 232, 238),
                              kitchen=(236, 229, 214), bal=(226, 236, 222), misc=(240, 236, 226)),
                  pill=(247, 243, 234), panel=(250, 247, 240)),
    "blue": dict(bg=(18, 46, 88), grid=(30, 64, 112), wall=(232, 241, 252), line=(170, 198, 230),
                 furn=(24, 56, 102), text=(232, 241, 252), dim=(230, 190, 110), accent=(230, 190, 110),
                 floors=dict(bed=(22, 52, 96), living=(24, 56, 102), wet=(28, 62, 112),
                             kitchen=(22, 52, 96), bal=(24, 60, 100), misc=(22, 52, 96)),
                 pill=(18, 46, 88), panel=(16, 40, 78)),
}

def ft_in(v):
    inches = int(round(v * 12))
    return "%d'-%d\"" % (inches // 12, inches % 12)

def parse_ft(s):
    m = re.findall(r"(\d+)'-(\d+)\"", s)
    return [int(a) + int(b) / 12 for a, b in m]

class Plan:
    def __init__(self, spec, theme="paper"):
        self.sp = spec
        self.t = THEMES[theme]
        self.rooms = []
        self.openings = []   # (type, orient, fixed, a, b, extra)
        self.layout()

    # ---------- layout in feet ----------
    def add(self, name, kind, x, y, w, h):
        self.rooms.append(dict(name=name, kind=kind, x=x, y=y, w=w, h=h))
        return self.rooms[-1]

    def layout(self):
        sp = self.sp
        W, H = sp["W"], sp["H"]
        Mw, Mh = sp["Mw"], sp["Mh"]
        Hb, Hc = Mh, H - Mh
        Tw, Ct = 7.0, 6.5
        extra = sp["beds"] - 1
        n_top = min(extra, 2)
        self.add("MASTER BEDROOM", "master", 0, 0, Mw, Hb)
        self.add("TOILET", "wet", Mw, 0, Tw, Hb * 0.58)
        self.add("DRESS", "dress", Mw, Hb * 0.58, Tw, Hb * 0.42)
        R = W - Mw - Tw
        bw = (R - Ct) / n_top
        x = Mw + Tw
        names = ["BEDROOM 2", "BEDROOM 3"]
        tops = []
        for i in range(n_top):
            tops.append(self.add(names[i], "bed", x, 0, bw, Hb))
            x += bw
            if i == 0 and n_top == 2:
                self.add("TOILET", "wet", x, 0, Ct, Hb)
                x += Ct
        if n_top == 1:
            self.add("TOILET", "wet", x, 0, Ct, Hb)
        # bottom band
        Lw = sp["Lw"]
        Lh = min(sp["Lh"], Hc - 8)
        Fw = 6.0
        self.add("LIVING ROOM", "living", 0, Hb, Lw, Lh)
        self.add("DINING", "dining", 0, Hb + Lh, Lw, Hc - Lh)
        self.add("FOYER", "foyer", Lw, Hb, Fw, Hc)
        x0 = Lw + Fw
        Rw = W - x0
        Kw = min(sp["Kw"], Rw)
        if Rw - Kw < 4:
            Kw = Rw
        Kh = sp["Kh"]
        self.add("KITCHEN", "kitchen", x0, H - Kh, Kw, Kh)
        if Rw - Kw >= 4:
            self.add("UTILITY", "utility", x0 + Kw, H - Kh, Rw - Kw, Kh)
        ru_h = Hc - Kh
        n_ru = max(extra - 2, 0)
        if n_ru == 0:
            self.add("STUDY / FAMILY LOUNGE" if ru_h > 12 else "STUDY", "study", x0, Hb, Rw, ru_h)
        else:
            hh = ru_h / n_ru
            for i in range(n_ru):
                self.add("BEDROOM %d" % (4 + i), "bed", x0, Hb + i * hh, Rw, hh)
        # balcony (outside footprint, below dining)
        Bw = min(sp["Bw"], Lw)
        self.bal = self.add("SKY BALCONY", "bal", 0, H, Bw, sp["Bh"])
        self.W, self.H, self.Hb, self.Lw, self.Lh, self.Fw, self.x0 = W, H, Hb, Lw, Lh, Fw, x0
        self.tops, self.Mw, self.Tw, self.Kh, self.Kw = tops, Mw, Tw, Kh, Kw
        self.build_openings()

    def build_openings(self):
        o = self.openings
        W, H, Hb, Lw, Lh, x0 = self.W, self.H, self.Hb, self.Lw, self.Lh, self.x0
        # windows: top wall
        o.append(("win", "h", 0, 4, max(self.Mw - 4, 6), 0))
        for r in self.tops:
            cx = r["x"] + r["w"] / 2
            o.append(("win", "h", 0, cx - 2.5, cx + 2.5, 0))
        # left wall: living, dining
        o.append(("win", "v", 0, Hb + 3, Hb + Lh - 3, 0))
        o.append(("win", "v", 0, Hb + Lh + 1.5, H - 1.5, 0))
        # right wall: kitchen, upper-right rooms
        o.append(("win", "v", W, H - self.Kh + 2.5, H - 2.5, 0))
        for r in self.rooms:
            if r["kind"] in ("study",) or (r["kind"] == "bed" and r["x"] >= x0 - 0.01 and r["y"] > 0):
                o.append(("win", "v", W, r["y"] + r["h"] / 2 - 2.5, r["y"] + r["h"] / 2 + 2.5, 0))
        if self.tops and self.tops[-1]["x"] + self.tops[-1]["w"] > W - 0.01:
            o.append(("win", "v", W, 4, 8.5, 0))
        # doors
        o.append(("door", "h", Hb, self.Mw - 5.2, self.Mw - 2.2, -1, "L"))                      # master -> hall
        o.append(("door", "v", self.Mw, 1.2, 4.0, +1, "T"))                                       # master toilet
        o.append(("door", "v", self.Mw, Hb * 0.58 + 1.0, Hb * 0.58 + 3.6, +1, "T"))               # dress
        for r in self.tops:
            o.append(("door", "h", Hb, r["x"] + 1.0, r["x"] + 4.0, -1, "L"))
        for r in self.rooms:
            if r["kind"] == "wet" and r["x"] > self.Mw + 0.01:
                o.append(("door", "h", Hb, r["x"] + 1.4, r["x"] + 4.0, -1, "L"))
            if r["kind"] == "study" or (r["kind"] == "bed" and r["x"] >= x0 - 0.01 and r["y"] > 0):
                o.append(("door", "v", x0, r["y"] + 1.2, r["y"] + 4.2, +1, "T"))
        o.append(("open", "v", Lw, Hb + 1.0, Hb + Lh - 1.0, 0))                                  # living-foyer
        o.append(("open", "v", Lw, Hb + Lh + 0.8, H - 0.8, 0))                                   # dining-foyer
        o.append(("door", "h", H, Lw + 0.8, Lw + 5.2, -1, "L"))                                   # main entry
        o.append(("door", "v", x0, H - self.Kh + 1.2, H - self.Kh + 4.0, +1, "T"))                # kitchen
        if self.Kw < self.W - x0 - 3.9:
            o.append(("open", "v", x0 + self.Kw, H - self.Kh + 1.5, H - self.Kh + 4.5, 0))
        bw = self.bal["w"]
        o.append(("slide", "h", H, bw / 2 - 3.5, bw / 2 + 3.5, 0))

    # ---------- drawing ----------
    def draw(self, W_px, H_px, info, panel_w=440):
        t = self.t
        self.im = Image.new("RGB", (W_px * S, H_px * S), t["bg"])
        d = self.d = ImageDraw.Draw(self.im)
        W, H = self.W, self.H
        Bh = self.bal["h"]
        left, top, right, bottom = 150, 160, W_px - (panel_w + 70 if panel_w else 150), H_px - 90
        ext_w, ext_h = W + 7, H + Bh + 8
        s = min((right - left) / ext_w, (bottom - top) / ext_h)
        self.s = s * S
        self.ox = (left + (right - left - W * s) / 2 + 2.5 * s) * S
        self.oy = (top + (bottom - top - (H + Bh) * s) / 2 + 3.0 * s) * S
        self.draw_grid(W_px, H_px)
        for r in self.rooms:
            self.floor(r)
        for r in self.rooms:
            self.furniture(r)
        self.walls()
        self.cut_openings()
        for r in self.rooms:
            self.label(r)
        self.dims()
        if panel_w:
            self.panel(W_px, H_px, panel_w, info)
        return self.im.resize((W_px, H_px), Image.LANCZOS)

    def X(self, ft):
        return self.ox + ft * self.s
    def Y(self, ft):
        return self.oy + ft * self.s
    def L(self, px):            # final-px width -> supersampled
        return max(1, int(px * S))

    def draw_grid(self, Wp, Hp):
        d, t = self.d, self.t
        step = 5 * self.s
        x = self.X(0) % step
        while x < Wp * S:
            d.line([(x, 0), (x, Hp * S)], fill=t["grid"], width=1)
            x += step
        y = self.Y(0) % step
        while y < Hp * S:
            d.line([(0, y), (Wp * S, y)], fill=t["grid"], width=1)
            y += step

    def rect(self, x, y, w, h, fill=None, outline=None, lw=1.6):
        t = self.t
        self.d.rectangle([self.X(x), self.Y(y), self.X(x + w), self.Y(y + h)],
                         fill=fill, outline=outline if outline else None, width=self.L(lw))

    def line(self, x1, y1, x2, y2, lw=1.6, col=None):
        self.d.line([(self.X(x1), self.Y(y1)), (self.X(x2), self.Y(y2))],
                    fill=col or self.t["line"], width=self.L(lw))

    def circle(self, cx, cy, r, fill=None, lw=1.6):
        self.d.ellipse([self.X(cx - r), self.Y(cy - r), self.X(cx + r), self.Y(cy + r)],
                       fill=fill, outline=self.t["line"], width=self.L(lw))

    def floor(self, r):
        t = self.t
        k = r["kind"]
        key = {"master": "bed", "bed": "bed", "study": "bed", "dress": "bed", "living": "living",
               "dining": "living", "foyer": "misc", "wet": "wet", "kitchen": "kitchen",
               "utility": "wet", "bal": "bal"}.get(k, "misc")
        self.rect(r["x"], r["y"], r["w"], r["h"], fill=t["floors"][key])
        if key == "wet" or k == "utility":       # tile grid
            x = r["x"]
            while x < r["x"] + r["w"]:
                self.line(x, r["y"], x, r["y"] + r["h"], 0.5, t["grid"])
                x += 1
            y = r["y"]
            while y < r["y"] + r["h"]:
                self.line(r["x"], y, r["x"] + r["w"], y, 0.5, t["grid"])
                y += 1
        if k in ("living", "dining", "foyer"):   # wood-ish flooring lines
            pass

    # ---------- walls ----------
    def walls(self):
        t, W, H = self.t, self.W, self.H
        segs = set()
        for r in self.rooms:
            if r["kind"] == "bal":
                continue
            x, y, w, h = [round(r[k], 3) for k in ("x", "y", "w", "h")]
            segs |= {("h", y, x, x + w), ("h", y + h, x, x + w), ("v", x, y, y + h), ("v", x + w, y, y + h)}
        for kind, f, a, b in segs:
            outer = (kind == "h" and (abs(f) < 1e-6 or abs(f - H) < 1e-6)) or \
                    (kind == "v" and (abs(f) < 1e-6 or abs(f - W) < 1e-6))
            th = 0.75 if outer else 0.5
            if kind == "h":
                self.d.rectangle([self.X(a - th / 2), self.Y(f - th / 2), self.X(b + th / 2), self.Y(f + th / 2)], fill=t["wall"])
            else:
                self.d.rectangle([self.X(f - th / 2), self.Y(a - th / 2), self.X(f + th / 2), self.Y(b + th / 2)], fill=t["wall"])
        # balcony rail
        b = self.bal
        for (x1, y1, x2, y2) in [(b["x"], b["y"], b["x"], b["y"] + b["h"]),
                                 (b["x"], b["y"] + b["h"], b["x"] + b["w"], b["y"] + b["h"]),
                                 (b["x"] + b["w"], b["y"], b["x"] + b["w"], b["y"] + b["h"])]:
            self.line(x1, y1, x2, y2, 4.0, t["wall"])
            ox = 0.22
            self.line(x1 + (ox if x1 == x2 and x1 == 0 else 0), y1, x2 + (ox if x1 == x2 and x1 == 0 else 0), y2, 1.2, t["line"])

    def cut_openings(self):
        t = self.t
        for op in self.openings:
            typ, orient, fixed, a, b = op[0], op[1], op[2], op[3], op[4]
            th = 0.85
            if orient == "h":
                self.d.rectangle([self.X(a), self.Y(fixed - th / 2), self.X(b), self.Y(fixed + th / 2)], fill=t["bg"])
            else:
                self.d.rectangle([self.X(fixed - th / 2), self.Y(a), self.X(fixed + th / 2), self.Y(b)], fill=t["bg"])
            if typ in ("win", "slide"):
                for off in (-0.3, 0.0, 0.3):
                    if orient == "h":
                        self.line(a, fixed + off, b, fixed + off, 1.3)
                    else:
                        self.line(fixed + off, a, fixed + off, b, 1.3)
                if typ == "slide":
                    self.line((a + b) / 2, fixed - 0.3, (a + b) / 2, fixed + 0.3, 1.3)
                # jambs
                for e in (a, b):
                    if orient == "h":
                        self.line(e, fixed - 0.4, e, fixed + 0.4, 2.2, t["wall"])
                    else:
                        self.line(fixed - 0.4, e, fixed + 0.4, e, 2.2, t["wall"])
            elif typ == "door":
                swing, hinge = op[5], op[6]
                w = b - a
                self.door(orient, fixed, a, b, swing, hinge)

    def door(self, orient, f, a, b, swing, hinge):
        w = b - a
        if orient == "h":
            hx = a if hinge == "L" else b
            hy = f
            # leaf end
            ex, ey = hx, hy + swing * w
            self.line(hx, hy, ex, ey, 2.2)
            bbox = [self.X(hx - w), self.Y(hy - w), self.X(hx + w), self.Y(hy + w)]
            if hinge == "L":
                ang = (0, 90) if swing > 0 else (270, 360)
            else:
                ang = (90, 180) if swing > 0 else (180, 270)
        else:
            hx = f
            hy = a if hinge == "T" else b
            ex, ey = hx + swing * w, hy
            self.line(hx, hy, ex, ey, 2.2)
            bbox = [self.X(hx - w), self.Y(hy - w), self.X(hx + w), self.Y(hy + w)]
            if hinge == "T":
                ang = (0, 90) if swing > 0 else (90, 180)
            else:
                ang = (270, 360) if swing > 0 else (180, 270)
        self.d.arc(bbox, ang[0], ang[1], fill=self.t["line"], width=self.L(1.1))

    # ---------- furniture ----------
    def fr(self, x, y, w, h, lw=1.5):
        self.rect(x, y, w, h, fill=self.t["furn"], outline=self.t["line"], lw=lw)

    def bed(self, x, y, w, l=6.5, pill=True):
        self.fr(x, y, w, l)
        self.fr(x + 0.15, y + 0.15, w - 0.3, 0.7, 1.0)
        if pill:
            half = (w - 0.6) / 2
            self.fr(x + 0.3, y + 0.25, half - 0.1, 1.3, 1.0)
            self.fr(x + 0.3 + half + 0.2, y + 0.25, half - 0.1, 1.3, 1.0)
        self.line(x, y + l * 0.42, x + w, y + l * 0.42, 1.0)

    def furniture(self, r):
        k, x, y, w, h = r["kind"], r["x"], r["y"], r["w"], r["h"]
        px, py = x + 0.3, y + 0.3
        if k in ("master", "bed"):
            bw = 6.0 if k == "master" else 5.0
            if w < bw + 5: bw = 4.5
            bx = x + (w - bw) / 2
            self.bed(bx, y + 0.5, bw)
            self.fr(bx - 1.7, y + 0.5, 1.4, 1.4)
            self.fr(bx + bw + 0.3, y + 0.5, 1.4, 1.4)
            wl = min(6.5, h - 6.0) if h > 11 else 0
            if wl > 3:   # wardrobe on right wall
                self.fr(x + w - 2.2, y + h - wl - 0.8, 2.0, wl)
                for i in range(1, 3):
                    self.line(x + w - 2.2, y + h - wl - 0.8 + wl * i / 3, x + w - 0.2, y + h - wl - 0.8 + wl * i / 3, 0.8)
        elif k == "dress":
            self.fr(x + 0.3, y + 0.3, w - 0.6, 1.6)
            self.line(x + 0.3, y + 1.1, x + w - 0.3, y + 1.1, 0.8)
        elif k == "wet":
            if w < 5 or h < 5:
                return
            # WC
            cx = x + w / 2
            self.fr(cx - 0.7, y + 0.5, 1.4, 0.8)
            self.d.ellipse([self.X(cx - 0.65), self.Y(y + 1.2), self.X(cx + 0.65), self.Y(y + 2.5)], fill=self.t["furn"], outline=self.t["line"], width=self.L(1.4))
            # basin
            self.fr(x + 0.3, y + h - 2.6, 1.4, 1.8)
            self.circle(x + 1.0, y + h - 1.7, 0.45)
            # shower
            sw = min(3.0, w - 1.0)
            self.fr(x + w - sw - 0.3, y + h - sw - 0.3, sw, sw)
            self.line(x + w - sw - 0.3, y + h - sw - 0.3, x + w - 0.3, y + h - 0.3, 0.8)
            self.circle(x + w - sw / 2 - 0.3, y + h - sw / 2 - 0.3, 0.22)
        elif k == "living":
            rw, rh = min(w - 5, 14), min(h - 5, 9)
            if rw > 4 and rh > 3:
                self.rect(x + (w - rw) / 2 + 1, y + h * 0.42, rw, rh, fill=None, outline=self.t["line"], lw=0.9)
            # TV unit along top wall
            self.fr(x + w / 2 - 3.5, y + 0.4, 7.0, 1.4)
            # sofa 3-seater + armchairs
            sy = y + h - 4.1
            self.fr(x + w / 2 - 4.2, sy, 8.4, 2.8)
            self.fr(x + w / 2 - 4.2, sy + 2.2, 8.4, 0.6, 1.0)
            for i in (1, 2):
                self.line(x + w / 2 - 4.2 + 8.4 * i / 3, sy, x + w / 2 - 4.2 + 8.4 * i / 3, sy + 2.2, 0.8)
            self.fr(x + 1.2, y + h - 6.5, 2.6, 2.6)
            self.fr(x + w / 2 - 2.0, y + h * 0.42 + 2.0, 4.0, 2.0)
            self.circle(x + w - 1.3, y + 1.3, 0.6)
        elif k == "dining":
            tw, th = (7.0, 3.6) if w > 14 else (5.5, 3.2)
            cx, cy = x + w / 2, y + h * 0.5
            self.fr(cx - tw / 2, cy - th / 2, tw, th)
            n = 3 if tw > 6 else 2
            for i in range(n):
                px_ = cx - tw / 2 + tw * (i + 0.5) / n
                self.fr(px_ - 0.7, cy - th / 2 - 1.45, 1.4, 1.3, 1.0)
                self.fr(px_ - 0.7, cy + th / 2 + 0.15, 1.4, 1.3, 1.0)
            self.fr(cx - tw / 2 - 1.5, cy - 0.7, 1.3, 1.4, 1.0)
            self.fr(cx + tw / 2 + 0.2, cy - 0.7, 1.3, 1.4, 1.0)
        elif k == "kitchen":
            cd = 2.1
            self.fr(x + 0.3, y + 0.3, w - 0.6, cd)                    # top counter
            self.fr(x + w - cd - 0.3, y + 0.3, cd, h - 0.6)            # right counter
            # hob
            hx = x + w * 0.38
            self.fr(hx, y + 0.5, 2.4, 1.6, 1.0)
            for dx, dy in ((0.6, 0.55), (1.8, 0.55), (0.6, 1.2), (1.8, 1.2)):
                self.circle(hx + dx, y + 0.5 + dy, 0.28, lw=1.0)
            # sink
            sy = y + h * 0.55
            self.fr(x + w - cd + 0.1 - 0.3, sy, 1.8, 2.6, 1.0)
            self.circle(x + w - 1.4, sy + 1.3, 0.5, lw=1.0)
            # fridge
            self.fr(x + 0.5, y + h - 3.0, 2.4, 2.4)
            self.line(x + 0.5, y + h - 3.0, x + 2.9, y + h - 0.6, 0.8)
        elif k == "utility":
            self.fr(x + 0.3, y + 0.3, min(2.2, w - 0.6), 2.2)
            self.circle(x + 0.3 + min(2.2, w - 0.6) / 2, y + 1.4, 0.7, lw=1.0)
        elif k == "study":
            self.fr(x + w / 2 - 3.0, y + 0.4, 6.0, 2.2)
            self.circle(x + w / 2, y + 3.6, 0.8)
            self.fr(x + w - 1.9, y + 3.0, 1.6, min(8.0, h - 4.0))
            self.fr(x + 0.5, y + h - 3.2, 5.5, 2.7)
        elif k == "foyer":
            self.fr(x + 0.4, y + h - 2.0, 4.0, 1.2)       # console
        elif k == "bal":
            for i in range(3):
                self.circle(x + 1.2 + i * 2.0, y + h - 1.1, 0.55)
            if w > 10:
                self.circle(x + w - 4.0, y + h / 2, 0.9)
                self.circle(x + w - 2.2, y + h / 2, 0.9)
                self.circle(x + w - 3.1, y + h / 2, 0.45)

    # ---------- labels ----------
    def label(self, r):
        k = r["kind"]
        if k == "wet" and (r["w"] < 6 or r["h"] < 6):
            return
        if k in ("dress", "utility") and r["h"] < 5:
            return
        fx, fy = 0.5, 0.5
        if k in ("master", "bed"): fy = 0.84 if r["h"] > 11 else 0.8
        elif k == "living": fy = 0.27
        elif k == "dining": fy = 0.86
        elif k == "kitchen": fy = 0.62; fx = 0.46
        elif k == "study": fy = 0.55
        elif k == "foyer": fy, fx = 0.30, 0.5
        elif k == "bal": fy = 0.5
        elif k == "wet": fy = 0.5
        cx, cy = self.X(r["x"] + r["w"] * fx) / S, self.Y(r["y"] + r["h"] * fy) / S
        name = r["name"]
        unit = self.s / S
        size = max(17, min(25, int(unit * 1.08)))
        small = k in ("wet", "dress", "utility", "foyer") or r["w"] < 8
        if small:
            size = int(size * 0.78)
        f1, f2 = font("serifb", size * S), font("mono", int(size * 0.72 * S))
        dims = "%s x %s" % (ft_in(r["w"]), ft_in(r["h"]))
        if k == "foyer" or self.d.textlength(dims, font=f2) / S > r["w"] * unit * 0.92:
            dims = ""
        lines = [(name if k != "wet" else "TOILET", f1, self.t["text"])]
        if dims: lines.append((dims, f2, self.t["dim"]))
        widths = [self.d.textlength(tx, font=fn) / 1 for tx, fn, _ in lines]
        wmax = max(widths) / S
        hh = sum((fn.size) for _, fn, _ in lines) / S * 1.25
        pad = 7
        self.d.rounded_rectangle([(cx - wmax / 2 - pad) * S, (cy - hh / 2 - pad * 0.6) * S,
                                  (cx + wmax / 2 + pad) * S, (cy + hh / 2 + pad * 0.6) * S],
                                 radius=6 * S, fill=self.t["pill"])
        yy = cy - hh / 2
        for (tx, fn, col), wd in zip(lines, widths):
            self.d.text(((cx) * S - wd / 2, yy * S), tx, font=fn, fill=col)
            yy += fn.size / S * 1.25

    # ---------- dimensions ----------
    def dline(self, x1, y1, x2, y2, text, side=1, horizontal=True):
        t = self.t
        col = t["dim"]
        self.line(x1, y1, x2, y2, 1.4, col)
        tk = 0.5
        for (x, y) in ((x1, y1), (x2, y2)):
            self.d.line([(self.X(x) - tk * self.s * 0.7, self.Y(y) + tk * self.s * 0.7),
                         (self.X(x) + tk * self.s * 0.7, self.Y(y) - tk * self.s * 0.7)], fill=col, width=self.L(2.2))
            if horizontal:
                self.line(x, y - tk * 0.9, x, y + tk * 0.9, 1.4, col)
            else:
                self.line(x - tk * 0.9, y, x + tk * 0.9, y, 1.4, col)
        f = font("mono", 17 * S)
        tw = self.d.textlength(text, font=f)
        mx, my = self.X((x1 + x2) / 2), self.Y((y1 + y2) / 2)
        if horizontal:
            self.d.rectangle([mx - tw / 2 - 6, my - 15 * S - 2, mx + tw / 2 + 6, my - 1], fill=t["bg"])
            self.d.text((mx - tw / 2, my - 15 * S - 3), text, font=f, fill=col)
        else:
            tmp = Image.new("RGBA", (int(tw) + 16, 17 * S + 16), (0, 0, 0, 0))
            td = ImageDraw.Draw(tmp)
            td.rectangle([0, 0, tmp.width, tmp.height], fill=t["bg"] + (255,))
            td.text((8, 6), text, font=f, fill=col)
            tmp = tmp.rotate(90, expand=True)
            self.im.paste(tmp, (int(mx - tmp.width - 2), int(my - tmp.height / 2)), tmp)

    def dims(self):
        W, H = self.W, self.H
        # overall top / left
        self.dline(0, -3.2, W, -3.2, ft_in(W), horizontal=True)
        self.dline(-3.2, 0, -3.2, H, ft_in(H), horizontal=False)
        # chain top
        xs = [0, self.Mw, self.Mw + self.Tw]
        for r in self.tops:
            xs.append(r["x"] + r["w"])
        for r in self.rooms:
            if r["kind"] == "wet" and r["x"] > self.Mw + self.Tw:
                xs.append(r["x"]); xs.append(r["x"] + r["w"])
        xs = sorted(set(round(v, 3) for v in xs + [W]))
        for a, b in zip(xs, xs[1:]):
            if b - a >= 4:
                self.dline(a, -1.5, b, -1.5, ft_in(b - a), horizontal=True)
        # chain left
        ys = [0, self.Hb, self.Hb + self.Lh, H]
        for a, b in zip(ys, ys[1:]):
            if b - a >= 4:
                self.dline(-1.5, a, -1.5, b, ft_in(b - a), horizontal=False)
        # balcony depth
        b = self.bal
        self.dline(b["x"] + b["w"] + 1.6, H, b["x"] + b["w"] + 1.6, H + b["h"], ft_in(b["h"]), horizontal=False)

    # ---------- title panel ----------
    def panel(self, Wp, Hp, pw, info):
        t, d = self.t, self.d
        x0, y0, x1, y1 = (Wp - pw - 40) * S, 60 * S, (Wp - 40) * S, (Hp - 60) * S
        d.rectangle([x0, y0, x1, y1], fill=t["panel"], outline=t["wall"], width=self.L(3))
        d.rectangle([x0 + 8 * S, y0 + 8 * S, x1 - 8 * S, y1 - 8 * S], outline=t["line"], width=self.L(1))
        cx = (x0 + x1) / 2
        def ctext(txt, yy, fnt, col):
            w = d.textlength(txt, font=fnt)
            d.text((cx - w / 2, yy * S), txt, font=fnt, fill=col)
        y = y0 / S + 46
        ctext("BALAJI IMPERIAL", y, font("serifb", 38 * S), t["text"]); y += 52
        ctext("ARCHITECTS & BUILDERS", y, font("mono", 16 * S), t["dim"]); y += 24
        ctext("NANDED  •  MAHARASHTRA", y, font("mono", 16 * S), t["dim"]); y += 34
        d.line([(x0 + 30 * S, y * S), (x1 - 30 * S, y * S)], fill=t["accent"], width=self.L(2)); y += 30
        def block(label, value, fnt_v):
            nonlocal y
            ctext(label, y, font("mono", 14 * S), t["dim"]); y += 22
            for ln in value:
                ctext(ln, y, fnt_v, t["text"]); y += fnt_v.size / S * 1.3
            y += 18
        block("PROJECT", wrap(info["project"].upper(), 18), font("serifb", 26 * S))
        block("UNIT TYPE", wrap(info["type"], 22), font("serif", 23 * S))
        block("CARPET AREA", [info["carpet"]], font("serifb", 25 * S))
        block("SUPER BUILT-UP", [info["sba"]], font("serifb", 25 * S))
        block("SHEET", ["TYPICAL UNIT PLAN", "SCALE 1:100"], font("mono", 18 * S))
        # north arrow
        ay = y + 62
        r = 34 * S
        d.ellipse([cx - r, ay * S - r, cx + r, ay * S + r], outline=t["wall"], width=self.L(2.5))
        d.polygon([(cx, ay * S - r + 6 * S), (cx - 14 * S, ay * S + r - 10 * S), (cx, ay * S + r - 20 * S)], fill=t["wall"])
        d.polygon([(cx, ay * S - r + 6 * S), (cx + 14 * S, ay * S + r - 10 * S), (cx, ay * S + r - 20 * S)], outline=t["wall"], width=self.L(1.5))
        d.text((cx - d.textlength("N", font=font("serifb", 22 * S)) / 2, (ay - 66) * S), "N", font=font("serifb", 22 * S), fill=t["text"])
        # scale bar (3 x 5 ft)
        by = ay + 66
        seg = 5 * self.s
        bx = cx - 1.5 * seg
        for i in range(3):
            d.rectangle([bx + i * seg, by * S, bx + (i + 1) * seg, by * S + 10 * S], fill=t["wall"] if i % 2 == 0 else t["bg"], outline=t["wall"], width=self.L(1.5))
        for i, lab in enumerate(["0", "5'", "10'", "15'"]):
            f = font("mono", 14 * S)
            d.text((bx + i * seg - d.textlength(lab, font=f) / 2, by * S + 14 * S), lab, font=f, fill=t["text"])
        # room schedule
        y = by + 62
        d.line([(x0 + 30 * S, y * S), (x1 - 30 * S, y * S)], fill=t["accent"], width=self.L(2)); y += 22
        ctext("ROOM SCHEDULE", y, font("mono", 15 * S), t["dim"]); y += 32
        seen = {}
        rows = []
        for r_ in self.rooms:
            if r_["kind"] in ("foyer",):
                continue
            nm = r_["name"]
            if nm == "TOILET":
                seen[nm] = seen.get(nm, 0) + 1
                nm = "TOILET %d" % seen[nm]
            rows.append((nm.title() if len(nm) > 3 else nm, "%s x %s" % (ft_in(r_["w"]), ft_in(r_["h"]))))
        fa, fb = font("serif", 17 * S), font("mono", 14 * S)
        for nm, dm in rows:
            if y > y1 / S - 70:
                break
            d.text((x0 + 34 * S, y * S), nm, font=fa, fill=t["text"])
            wd = d.textlength(dm, font=fb)
            d.text((x1 - 34 * S - wd, (y + 3) * S), dm, font=fb, fill=t["dim"])
            d.line([(x0 + 34 * S, (y + 26) * S), (x1 - 34 * S, (y + 26) * S)], fill=t["grid"], width=self.L(1))
            y += 31
        ctext("NOT TO SCALE  •  FOR ILLUSTRATION", y1 / S - 40, font("mono", 12 * S), t["dim"])


def wrap(s, n):
    words, lines, cur = s.split(), [], ""
    for w in words:
        if len(cur) + len(w) + 1 > n and cur:
            lines.append(cur); cur = w
        else:
            cur = (cur + " " + w).strip()
    lines.append(cur)
    return lines


def spec_from(fp):
    W, H = parse_ft(fp["dimensionString"])[:2]
    ls = parse_ft(fp["cadLayout"]["livingSalon"])
    ms = parse_ft(fp["cadLayout"]["masterSuite"])
    bs = parse_ft(fp["cadLayout"]["skyBalcony"])
    ks = parse_ft(fp["cadLayout"]["kitchenPrep"])
    beds = int(float(re.match(r"\s*([\d.]+)", fp["type"]).group(1)))
    return dict(W=W, H=H, Lw=ls[0], Lh=ls[1], Mw=ms[0], Mh=ms[1], Bw=bs[0], Bh=bs[1], Kw=ks[0], Kh=ks[1], beds=beds)


if __name__ == "__main__":
    data = json.load(open(sys.argv[1]))
    out = sys.argv[2]
    only = sys.argv[3] if len(sys.argv) > 3 else None
    for p in data:
        for fp in p["floorPlan"]:
            fn = fp["image"].split("/")[-1]
            if only and only not in (p["id"] + "/" + fn):
                continue
            pl = Plan(spec_from(fp))
            im = pl.draw(FW, FH, dict(project=p["name"], type=fp["type"], carpet=fp["carpetArea"], sba=fp["superBuiltUp"]))
            path = os.path.join(out, "projects", p["id"], fn)
            os.makedirs(os.path.dirname(path), exist_ok=True)
            im.save(path, optimize=True)
            print("wrote", path, im.size, os.path.getsize(path) // 1024, "KB")
