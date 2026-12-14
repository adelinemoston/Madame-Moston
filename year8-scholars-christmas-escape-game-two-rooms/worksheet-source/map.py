import cairocffi as cairo, math, random
W, H = 1600, 980
s = cairo.ImageSurface(cairo.FORMAT_RGB24, W, H)
c = cairo.Context(s)
c.set_source_rgb(0.97, 0.98, 1.0); c.paint()
random.seed(4)

def font(size, bold=False):
    c.select_font_face("DejaVu Sans", cairo.FONT_SLANT_NORMAL,
                       cairo.FONT_WEIGHT_BOLD if bold else cairo.FONT_WEIGHT_NORMAL)
    c.set_font_size(size)

def text_c(x, y, t, size, bold=False, rgb=(0.13, 0.19, 0.16)):
    font(size, bold); xb, _, ew, _, _, _ = c.text_extents(t)
    c.set_source_rgb(*rgb); c.move_to(x - ew / 2 - xb, y); c.show_text(t)

def tree(x, y, sc=1.0):
    c.set_source_rgb(0.42, 0.62, 0.50)
    c.move_to(x, y - 34 * sc); c.line_to(x - 16 * sc, y); c.line_to(x + 16 * sc, y); c.close_path(); c.fill()
    c.set_source_rgb(0.45, 0.33, 0.25); c.rectangle(x - 3 * sc, y, 6 * sc, 8 * sc); c.fill()

# border
c.set_source_rgb(0.18, 0.45, 0.71); c.set_line_width(6); c.rectangle(8, 8, W - 16, H - 16); c.stroke()
text_c(W / 2, 64, "Le pôle Nord · carte", 40, True, (0.12, 0.22, 0.39))

# river under the bridge
c.set_source_rgb(0.70, 0.84, 0.95); c.set_line_width(26)
c.move_to(60, 640); c.curve_to(350, 600, 450, 760, 640, 720); c.curve_to(760, 700, 820, 620, 860, 560); c.stroke()
# frozen lake
c.save(); c.translate(860, 470); c.scale(1.6, 1); c.arc(0, 0, 80, 0, 2 * math.pi); c.restore()
c.set_source_rgb(0.78, 0.89, 0.97); c.fill_preserve(); c.set_source_rgb(0.55, 0.72, 0.88); c.set_line_width(3); c.stroke()
# hill
c.set_source_rgb(0.88, 0.90, 0.93); c.move_to(380, 470); c.curve_to(440, 330, 560, 330, 620, 470); c.close_path(); c.fill()
# forest
for i in range(16):
    tree(990 + random.uniform(0, 260), 200 + random.uniform(0, 60) if i%2 else 330 + random.uniform(0,40), random.uniform(0.8, 1.3))
for (x, y) in [(120, 200), (170, 260), (1480, 560), (1520, 620), (300, 880), (1250, 920), (640, 250), (60, 420)]:
    tree(x, y, 0.9)
# snowflakes
c.set_source_rgb(0.80, 0.86, 0.94)
for i in range(160):
    c.arc(random.uniform(20, W - 20), random.uniform(90, H - 20), random.uniform(1.5, 3.5), 0, 7); c.fill()

places = [
    (0, "l'atelier et l'écurie", 800, 860),
    (1, "le lac gelé", 860, 470),
    (2, "la forêt de sapins", 1120, 300),
    (3, "la grotte de glace", 210, 470),
    (4, "la colline", 500, 420),
    (5, "la patinoire", 1180, 700),
    (6, "le vieux moulin", 1440, 380),
    (7, "la cabane du bûcheron", 720, 170),
    (8, "le pont", 520, 715),
    (9, "la tour de l'horloge", 1400, 840),
]
for n, name, x, y in places:
    c.new_path(); c.set_source_rgb(1, 1, 1); c.arc(x, y, 38, 0, 7); c.fill_preserve()
    c.set_source_rgb(0.84, 0.15, 0.24); c.set_line_width(6); c.stroke()
    text_c(x, y + 16, str(n), 44, True, (0.84, 0.15, 0.24))
    font(26, True); ew = c.text_extents(name)[2]
    c.new_path(); c.set_source_rgb(1, 1, 1); c.rectangle(x - ew / 2 - 10, y + 48, ew + 20, 38); c.fill()
    text_c(x, y + 76, name, 26, True)
s.write_to_png(__import__("os").path.join(__import__("os").path.dirname(__file__), "carte.png"))
