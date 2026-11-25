# Builds every ReportAR logo asset from one geometry (1024 logo units).
TEAL, MIST, CORAL = "#225252", "#EDF2EB", "#D84D2C"
ROADS = "M404,0h216v1024h-216zM0,404h1024v216h-1024z"
PIN = "M512,750L367,522.4A172,172 0 1 1 657,522.4Z"
HOLE = "M512,320a110,110 0 1 0 0.01,0z"
CHECK = "M454,434l44,44l82,-94"
POTHOLES = open("potholes.txt").read().strip()  # traced from the source art
TILE = "M232,0h560a232,232 0 0 1 232,232v560a232,232 0 0 1 -232,232h-560a232,232 0 0 1 -232,-232v-560a232,232 0 0 1 232,-232z"

def dashes(start, end):
    """Center-line dashes (52 on, 44 off, 18 wide) between start and end along one road."""
    out = []
    pos = start - 20  # dash offset 20, like the source art
    while pos < end:
        a, b = max(pos, start), min(pos + 52, end)
        if b > a: out.append((a, b))
        pos += 96
    return out

def dash_path(extent):
    lo, hi = -extent, 1024 + extent
    d = []
    for a, b in dashes(lo, 404) + dashes(620, hi):
        d.append(f"M503,{a}h18v{b-a}h-18z")
        d.append(f"M{a},503h{b-a}v18h-{b-a}z")
    return "".join(d)

def svg(tile=False, dashed=True):
    body = [f'<rect width="1024" height="1024" fill="{TEAL}"/>', f'<path d="{ROADS}" fill="{MIST}"/>']
    body.append(f'<path d="{POTHOLES}" fill="{TEAL}" fill-rule="evenodd"/>')
    if dashed: body.append(f'<path d="{dash_path(0)}" fill="{TEAL}"/>')
    body += [f'<path d="{PIN}" fill="{CORAL}"/>', f'<path d="{HOLE}" fill="{TEAL}"/>',
             f'<path d="{CHECK}" fill="none" stroke="{MIST}" stroke-width="32" stroke-linecap="square"/>']
    inner = "\n    ".join(body)
    if tile:
        return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1024 1024">\n  <clipPath id="t"><path d="{TILE}"/></clipPath>\n  <g clip-path="url(#t)">\n    {inner}\n  </g>\n</svg>\n'
    return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1024 1024">\n  {inner}\n</svg>\n'

V = 'xmlns:android="http://schemas.android.com/apk/res/android"'
def vector(viewport, size, inner):
    return f'<?xml version="1.0" encoding="utf-8"?>\n<vector {V}\n    android:width="{size}dp"\n    android:height="{size}dp"\n    android:viewportWidth="{viewport}"\n    android:viewportHeight="{viewport}">\n{inner}</vector>\n'

def p(d, fill=None, stroke=None, width=None, evenodd=False):
    a = [f'android:pathData="{d}"']
    if fill: a.append(f'android:fillColor="{fill}"')
    if stroke: a += [f'android:strokeColor="{stroke}"', f'android:strokeWidth="{width}"', 'android:strokeLineCap="square"']
    if evenodd: a.append('android:fillType="evenOdd"')
    return "        <path " + " ".join(a) + " />\n"

# Adaptive icon: the 1024 logo fills the 72dp visible area of a 108dp layer -> viewport 1536, logo offset 256.
G = '    <group android:translateX="256" android:translateY="256">\n'
bg = vector(1536, 108, f'    <path android:pathData="M0,0h1536v1536h-1536z" android:fillColor="{TEAL}" />\n' + G
            + p("M404,-256h216v1536h-216zM-256,404h1536v216h-1536z", MIST) + p(POTHOLES, TEAL, evenodd=True) + p(dash_path(256), TEAL) + "    </group>\n")
fg = vector(1536, 108, G + p(PIN, CORAL) + p(HOLE, TEAL) + p(CHECK, stroke=MIST, width=32) + "    </group>\n")
mono = vector(1536, 108, G + p(PIN + HOLE, "#000000", evenodd=True) + p(CHECK, stroke="#000000", width=32) + "    </group>\n")
mark = vector(1024, 32, f'    <group>\n        <clip-path android:pathData="{TILE}" />\n'
              + p("M0,0h1024v1024h-1024z", TEAL) + p(ROADS, MIST) + p(POTHOLES, TEAL, evenodd=True) + p(dash_path(0), TEAL) + p(PIN, CORAL) + p(HOLE, TEAL) + p(CHECK, stroke=MIST, width=32) + "    </group>\n")

files = {"logo.svg": svg(), "mark.svg": svg(tile=True),
         "ic_launcher_background.xml": bg, "ic_launcher_foreground.xml": fg, "ic_launcher_monochrome.xml": mono, "brand_mark.xml": mark}
for name, text in files.items():
    open(name, "w").write(text)
