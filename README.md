# Animator: Curves, Color, Motion, and a World of Flags

**Live app:** https://thespiritpilot.github.io/animator/

This is my CS 61A Project 4 (Animator) app with its Problem 12 extension.
Animator runs programs written in a small Gleam-like language, where
`draw(shape_slider)` returns a list of paths, and animates them on a canvas.
This repository holds only the built, deployed app (`index.html`,
`animator.css`, and one bundled script). Course policy keeps the project
source private.

## Try it in one minute

1. Open the live app, pick **`flower`** from the drawing menu at the bottom
   left, and drag the **shape** slider. Arcs, colors, and easing are all new
   in this extension.
2. Click the faint **"thank you ♥"** in the top-right corner of the canvas.
   That's the easter egg (described below).
3. Click any country on the world map to see its flag paint itself in. Drag
   the **progress** slider to scrub through the painting like a video.

## What makes this extension different

### 1. A richer drawing language, not just more drawings

The extension adds new constructors to the language itself, so any
program can use them:

| New in the language | What it does |
|---|---|
| `Circle`, `Arc`, `Polygon`, `Bezier` | Curved and closed shapes. The pen traces each one along its outline as it animates. An `Arc` can draw clockwise or counter-clockwise. |
| `Colored(shape, Rgb(..) / Hsl(..))` | Color for any shape. HSL hues wrap around, so a loop index makes a rainbow. |
| `Eased(shape, EaseIn / EaseOut / EaseInOut / Bounce / Linear)` | Changes how the pen moves while a path is revealed. `Bounce` draws the path, pulls back, and redraws it. |
| `polar(center, radius, degrees)` | The language has only integers and no trigonometry, so this one built-in makes rings, flowers, and stars possible. |

Wrappers nest, for example `Colored(Eased(Circle(..), Bounce), Hsl(..))`,
and the outermost one wins. All existing programs and tests still work,
because `Point`, `Line`, and `Path` are unchanged.

### 2. 197 flags, written entirely in that language

The `world_flags_a_l` and `world_flags_m_z` drawings contain flags for every
UN member, plus Palestine, Vatican City, Hong Kong, and Taiwan. Each one is
code in the drawing language. The canvas can only stroke lines, so filled
shapes are built with helper functions written in the language itself:

- **Fills:** rectangles are filled with overlapping strokes, polygons and
  stars with nested shrinking outlines, and discs with concentric circles.
- **Crescents** (Türkiye, Pakistan, Algeria, ...) are filled scanline by
  scanline. The language has no square root, so it computes one with an
  integer square root (Newton's method), written in the language.
- **Diagonal bands** are clipped exactly to the flag's corners (Tanzania,
  Namibia, the Union Jack).
- **A reusable `union_jack`** appears in the flags of the UK, Australia, New
  Zealand, Fiji, and Tuvalu.

Proportions follow the official ratios where practical. Türkiye's crescent
and star, for example, use the measurements in its flag law. Very detailed
emblems (coats of arms, animals, text) are simplified to a few shapes.

### 3. Each flag paints like a video, and you can scrub it

In a flag drawing, the slider becomes a **progress** bar for that one flag.
It moves along as the flag paints, and dragging it pauses on any moment of
the painting. Play continues from there. You choose the country from the
list next to the controls, or on the map.

### 4. The "thank you ♥" easter egg

> *As an international student, I often felt lonely.
> This is for everyone who made Berkeley feel like home.*

Clicking the hidden button:

- dims the page, shows the dedication large in the center, glides it into
  place, and makes it glow three times;
- opens on **Türkiye's** flag;
- shows an interactive **SVG world map**. The app downloads the Natural Earth
  country shapes and decodes and projects them itself, with no map library.
  Russia and Fiji, which cross the 180° meridian, are drawn without streaks.
  Microstates such as Vatican City, Monaco, and Nauru get clickable dots.
  Every flag can be reached with one click.
- pins a *scannable* **Spotify Code** for "Home" by Phillip Phillips in the
  corner of the canvas while you browse flags. Each time you pick a country,
  it replays its entrance: the logo spins up and the bars bounce into place.
  Its 23 bars match Spotify's official code for the song to within half a
  unit, so the Spotify app's camera can scan it from the screen. Click it to
  open the song. The same code is also a drawing written in the drawing
  language (`spotify_code`): the logo is a disc with three Bézier slots.

## Credits

- Country shapes: [Natural Earth](https://www.naturalearthdata.com/) via the
  [world-atlas](https://github.com/topojson/world-atlas) package (public
  domain), loaded from the jsDelivr CDN.
- Built on the CS 61A Animator project.
