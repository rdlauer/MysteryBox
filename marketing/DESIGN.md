---
name: Letter Know
description: Your front door, with the mail measured in pencil on its frame.
colors:
  hallway-yellow: "#ffc83a"
  logo-blue: "#1f5fa8"
  logo-blue-deep: "#184d8b"
  casing-white: "#ffffff"
  casing-shade: "#dfe5ee"
  navy-ink: "#14244a"
  pencil-red: "#c9301f"
  sky: "#8fd3f4"
  lawn: "#58a64f"
  stone: "#d9dde2"
  post-light: "#b98a5e"
  post-dark: "#86593e"
typography:
  display:
    fontFamily: "Paytone One, Arial Rounded MT Bold, sans-serif"
    fontSize: "clamp(2.75rem, 6.3vw, 5.75rem)"
    fontWeight: 400
    lineHeight: 1
    letterSpacing: "-0.02em"
  headline:
    fontFamily: "Paytone One, Arial Rounded MT Bold, sans-serif"
    fontSize: "clamp(2.25rem, 4.4vw, 4rem)"
    fontWeight: 400
    lineHeight: 1.04
    letterSpacing: "-0.02em"
  body:
    fontFamily: "Cabin, Gill Sans, sans-serif"
    fontSize: "1.1875rem"
    fontWeight: 400
    lineHeight: 1.55
  pencil-note:
    fontFamily: "Gochi Hand, Comic Sans MS, cursive"
    fontSize: "clamp(1.375rem, 2.05vw, 1.875rem)"
    fontWeight: 400
    lineHeight: 1
rounded:
  control: "10px"
components:
  button-primary:
    backgroundColor: "{colors.logo-blue}"
    textColor: "{colors.casing-white}"
    rounded: "{rounded.control}"
    padding: "1.05rem 2rem"
  button-primary-hover:
    backgroundColor: "{colors.logo-blue-deep}"
  button-demo:
    backgroundColor: "{colors.casing-white}"
    textColor: "{colors.navy-ink}"
    rounded: "{rounded.control}"
    padding: "0.8rem 1.15rem"
  button-demo-collect:
    backgroundColor: "{colors.navy-ink}"
    textColor: "{colors.casing-white}"
    rounded: "{rounded.control}"
    padding: "0.8rem 1.15rem"
---

# Design System: Letter Know

## Overview

**Creative North Star: "Height marks on the door frame"**

The page is a front door seen from the hallway. The wall holds the words, the white casing runs the full height of the page, and the doorway looks out at the mailbox. Families pencil their kids' heights on that casing; here it records the mail, because Letter Know works by measuring how much closer the mail has come.

The drawing style follows the logo: flat color, navy outlines, rounded joins.

**Key Characteristics:**

- One door from lintel to floor, at one scale.
- Whole regions of saturated color.
- Handwriting only where someone could have written on the frame.

## Colors

Painted-house brights taken from the logo, plus a yellow wall.

### Primary

- **Hallway Yellow** (#ffc83a): the upper wall and page ground; small headings on the blue wall.
- **Logo Blue** (#1f5fa8): the main button and the lower wall.

### Secondary

- **Pencil Red** (#c9301f): marks, rules between statements, text selection.

### Neutral

- **Casing White** (#ffffff) and **Casing Shade** (#dfe5ee): the door frame and trim.
- **Navy Ink** (#14244a): all text on yellow or white, every drawn outline, focus rings.

### Tertiary

- **Sky, Lawn, Stone, Post**: outdoors only, never on the wall.

**The Wall Rule.** Color fills a whole region of the door. It is never a small accent on a neutral page.

## Typography

**Display:** Paytone One, close to the logo's lettering. **Body:** Cabin. **Pencil:** Gochi Hand.

- **Display** (400, clamp(2.75rem, 6.3vw, 5.75rem), 1): the page headline only.
- **Headline** (400, clamp(2.25rem, 4.4vw, 4rem), 1.04): section headings.
- **Body** (400, 1.1875rem, 1.55): up to 34em wide.
- **Pencil note** (400, at least 1.25rem, 1): marks and notes on the casing.

**The Pencil Rule.** Handwriting appears on the casing and nowhere else.

## Layout

Each section is one row of three columns: wall 54.2, casing 16, doorway 29.8. Rows stack without gaps so the frame stays unbroken. Wall padding is clamp(1.5rem, 4.45vw, 5rem) at the sides.

At 860px and below, the wall sits above its own stretch of casing and doorway. At 560px and below, the day names leave the marks and the main button fills the width.

## Elevation & Depth

Flat. Depth comes from the casing's moulding lines and the trim between regions. No drop shadows.

## Shapes

Controls have 10px corners. Drawn objects have navy outlines with rounded joins. Pencil marks are 5px lines, tilted 0.6 degrees.

## Components

- **Main button:** Logo Blue with white text. Hover deepens the blue and lifts it 2px.
- **Demonstration buttons:** white with a 3px navy border; hover inverts. "Collect the mail" is solid navy. Unavailable buttons (aria-disabled) turn transparent with a dashed border.
- **Pencil mark:** a red line with a handwritten label under it. On load the marks draw in from lowest to highest.
- **Mail demonstration (signature):** adding mail shortens the red measured line, and a mark appears on the casing level with the top of the pile. Earlier marks stay, faded, until the mail is collected.
- **Parts list:** linked part name beside its plain-words job, separated by 2px light blue lines.

## Do's and Don'ts

### Do:

- **Do** keep the casing continuous from the top of the page to the floor.
- **Do** line up a mark with the thing it measures.
- **Do** label example data as an example.

### Don't:

- **Don't** put handwriting on the wall, buttons, or body copy.
- **Don't** break the wall into rows of equal cards.
- **Don't** place the mascot on Logo Blue; it disappears.
