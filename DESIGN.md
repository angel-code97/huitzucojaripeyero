---
name: Huitzuco Jaripeyero
description: La cartelera de jaripeos de Huitzuco y la región, marcada a fuego sobre cuero negro.
colors:
  rojo: "#cf0a0a"
  naranja: "#dc5f00"
  negro: "#000000"
  cuero: "#111010"
  brasa: "#3a0d06"
  ceniza: "#eeeeee"
  humo: "#a9a6a4"
typography:
  display:
    fontFamily: "Big Shoulders Display, Arial Narrow, sans-serif"
    fontSize: "clamp(4.25rem, 22vw, 10.5rem)"
    fontWeight: 900
    lineHeight: 0.8
    letterSpacing: "-0.01em"
  headline:
    fontFamily: "Big Shoulders Display, Arial Narrow, sans-serif"
    fontSize: "clamp(3.5rem, 9vw, 6rem)"
    fontWeight: 900
    lineHeight: 0.92
  title:
    fontFamily: "Big Shoulders Display, Arial Narrow, sans-serif"
    fontSize: "clamp(1.75rem, 3.4vw, 2.6rem)"
    fontWeight: 900
    lineHeight: 0.92
  body:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.55
  label:
    fontFamily: "Big Shoulders Display, Arial Narrow, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 800
    lineHeight: 1
    letterSpacing: "0.04em"
  label-small:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "0.7rem"
    fontWeight: 700
    letterSpacing: "0.12em"
rounded:
  none: "0px"
spacing:
  trazo: "3px"
  gutter-sm: "16px"
  gutter-md: "24px"
  gutter-lg: "40px"
  section: "80px"
  section-lg: "112px"
  container: "84rem"
components:
  button-primary:
    backgroundColor: "{colors.rojo}"
    textColor: "{colors.ceniza}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "12px 22px"
    height: "52px"
  button-primary-hover:
    backgroundColor: "{colors.naranja}"
    textColor: "{colors.negro}"
  button-line:
    backgroundColor: "transparent"
    textColor: "{colors.ceniza}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "12px 22px"
    height: "52px"
  button-line-hover:
    textColor: "{colors.naranja}"
  filter-chip:
    backgroundColor: "transparent"
    textColor: "{colors.ceniza}"
    rounded: "{rounded.none}"
    padding: "7px 18px"
    height: "46px"
  filter-chip-pressed:
    backgroundColor: "{colors.ceniza}"
    textColor: "{colors.negro}"
  placa:
    backgroundColor: "{colors.cuero}"
    textColor: "{colors.ceniza}"
    rounded: "{rounded.none}"
    padding: "20px"
  sello:
    backgroundColor: "transparent"
    textColor: "{colors.ceniza}"
    rounded: "{rounded.none}"
    padding: "12px 4px"
  cinta:
    backgroundColor: "{colors.rojo}"
    textColor: "{colors.negro}"
    padding: "12px 20px"
---

# Design System: Huitzuco Jaripeyero

## Overview

**Creative North Star: "El Registro de Fierros"**

The site is a branding ledger: every jaripeo is burned onto black leather. The ground is pure black with a faint leather grain, the type is a stamped, condensed plate face set huge and in capitals, and every frame, rule and mark is drawn with one single stroke weight. Heat is the only accent logic: iron red is the resting brand color, and anything live (the countdown seconds, hover, focus) glows to ember orange.

Density is ranchero and practical: date, place and hour are visible on every record, never hidden behind a click. Corners are square, depth is flat, and the page reads as a poster and a register at once. Motion has one grammar, heat and branding: on entry the Fierro mark traces itself, the masthead is stamped in left to right and ignites, the next-jaripeo plate drops in and its day numeral lands like a brand (scale and blur settling, orange cooling to red). Countdown digits drop in as they change. Date stamps flash orange once as they scroll into view (staggered, capped), the organizer steps light up orange and stay lit, a stamp heats and thickens on hover or focus, and the month filter crossfades through a view transition. Below the hero, content enters once as it scrolls into view: section and month headings are stamped in left to right with a clip reveal, and rows, copy and steps rise 14px while fading in, in short capped cascades of 80ms. The date ribbon runs at the foot of the first view. Without JavaScript nothing is hidden. Under reduced motion all spatial movement is removed, and only the color changes that carry state remain.

**Key Characteristics:**
- Black leather ground with a 5% fractal grain, ceniza text, iron-red accent.
- One stroke weight (3px) for every border, rule, frame, focus ring and brand mark.
- Big Shoulders Display, uppercase, very tight leading, for display and interface labels; Archivo for reading.
- Square corners everywhere; depth by tonal plates and strokes. One shadow only: the hero's next-event plate, which rises over the title (`0 24px 48px -12px` black).
- Heat as state: ceniza to naranja to rojo.

## Colors

A four-color palette fixed by the owner (black, iron red, ember orange, ash), extended only by three derived neutrals for plates and secondary text.

### Primary
- **Hierro al Rojo** (rojo): the brand iron. Primary buttons, the second line of the masthead, the big date numeral on the placa, the Fierro mark, the date ribbon and the whole "Organizas" band. As text it appears only at display sizes.

### Secondary
- **Brasa Viva** (naranja): heat and life. Countdown seconds, hover on links and line buttons, focus rings, place and hour icons, the follower count, the step numerals. Never a resting fill for large areas.

### Neutral
- **Cuero Quemado** (negro): the page ground carrying the leather grain; also the inverted fill of buttons and panels inside the red band.
- **Cuero** (cuero): black barely lifted, for plates (the hero placa, the empty-state panel).
- **Brasa Apagada** (brasa): muted red surface for featured records (at 60%) and the generic flyer.
- **Ceniza** (ceniza): primary text, strokes on frames and stamps, pressed filter fill. Dividers use ceniza at 15%, inactive filter borders at 35%, inactive countdown cells at 40%.
- **Humo** (humo): secondary text on black (about 8:1): metadata, captions, the year beside a month heading.

### Named Rules
**The Heat Rule.** Orange means alive right now: hover, focus, the ticking second. Red is the iron at rest. Do not swap them.

**The Fixed Palette Rule.** The four owner colors are the brand; any new color must be a tint, shade or alpha of them.

## Typography

**Display Font:** Big Shoulders Display (with Arial Narrow, sans-serif)
**Body Font:** Archivo (with system-ui, sans-serif)

**Character:** A stamped, die-cut plate face shouting in capitals, paired with a sturdy grotesque that stays plain and legible on a phone in the sun.

### Hierarchy
- **Display** (900, clamp(4.25rem, 22vw, 10.5rem), 0.8): the masthead "HUITZUCO / JARIPEYERO" only, full width, second line in rojo.
- **Headline** (900, clamp(3.5rem, 9vw, 6rem), 0.92): section titles, uppercase, one key word in rojo (or negro on the red band).
- **Title** (900, clamp(1.75rem, 3.4vw, 2.6rem), 0.92): event names in the cartelera; month headings at 2.4rem.
- **Body** (400, 1.0625rem, 1.55): Archivo for all reading copy; lead lines at 500 weight, 1.3 to 1.75rem, 26 to 52ch.
- **Label** (800, 1.25rem, 0.04em, uppercase): Big Shoulders for buttons, filters, nav and share links.
- **Label Small** (700, 0.7rem, 0.12em, uppercase): Archivo, only for countdown unit names under their digits.

### Named Rules
**The Stamped Numeral Rule.** Dates and countdown digits are set in the display face at 900 with tabular numerals, and the day number is the biggest thing in its record.

**The Capitals Rule.** Display-face text is uppercase; Archivo reading text is sentence case.

## Layout

One centered container (max 84rem) with gutters of 16px, 24px from sm and 40px from lg. Sections breathe with 80px vertical padding, 112px from lg. The hero is a 12-column grid at lg: the masthead spans all 12 columns, the tagline and calls to action sit under it across 6, and the next-jaripeo placa (columns 8–12) rises over the masthead's second line, overlapping its tail. The cartelera is a dated register: a month heading over a full-stroke rule, then records divided by ceniza/15 strokes; each record is a grid of stamp, details (with share under them) and flyer, kept as three columns on phones with a small flyer thumbnail. Flyers are always 4:5. Mobile first: the nav collapses into a "Menú" disclosure, and touch targets are at least 44px.

## Elevation & Depth

Flat, with one exception: the hero plate carries a soft offset shadow (`0 24px 48px -12px rgb(0 0 0 / .9)`) because it overlaps the tail of the title. Elsewhere depth comes from tonal plates (cuero on negro, brasa for featured), from the full-width red band, and above all from the 3px stroke that frames every plate. The leather grain is the only texture.

### Named Rules
**The One Stroke Rule.** Every border, rule, frame, focus outline and brand mark uses the same weight, `--trazo` (3px). Lighter hierarchy is made with alpha on ceniza, never with a thinner line.

## Shapes

Square and branded. All corners are 0px. Strokes end square with miter joins, in the Fierro mark and in every icon. Recurring forms are the framed plate (a stroke box on cuero), the stamp box (a bordered column of weekday, day and month) and the 4:5 flyer.

## Components

### Buttons
Heavy plates with the same stroke as everything else.
- **Shape:** square corners (0px), 3px border in currentColor, min height 52px (44px in the header).
- **Primary:** rojo fill and border, ceniza text, Big Shoulders 800 uppercase 1.25rem, 12px 22px padding, about 10px icon gap.
- **Hover / Focus:** primary heats to a naranja fill with negro text over 0.25s on the hierro ease. Focus is a 3px naranja outline at 3px offset.
- **Line:** transparent with ceniza stroke and text; hover turns stroke and text naranja. Inside the red band it inverts to a negro fill with ceniza text and hovers to a ceniza fill with negro text.

### Chips
- **Style:** month filter; transparent, 3px border of ceniza at 35%, Big Shoulders 800 uppercase 1.2rem, min height 46px.
- **State:** hover turns stroke and text naranja; pressed (`aria-pressed`) fills ceniza with negro text.

### Cards / Containers
- **Corner Style:** 0px.
- **Background:** the placa is cuero, with a negro header strip for the countdown.
- **Shadow Strategy:** a single soft offset shadow on the hero plate only; see Elevation & Depth.
- **Border:** 3px ceniza around and between its zones; on entry the border cools once from naranja to ceniza.
- **Internal Padding:** 16px, 20px from sm.

### Navigation
Big Shoulders 700 uppercase 1.25rem in ceniza, naranja on hover, plus a line button to Facebook. On mobile a "Menú / Cerrar" line button opens a framed negro panel of stacked links separated by ceniza/15 strokes.

### Sello (date stamp)
The signature. A 3px ceniza box holding the short weekday, a huge 900 day numeral and the short month. Hovering or focusing within its record plays "herrar": the stamp heats ceniza, naranja, rojo over 0.9s, its stroke doubles, and it stays red. Featured records show this heated state at rest.

### Cinta (date ribbon)
A full-width rojo band between 3px negro rules, scrolling dates in negro and places in ceniza at 1.9rem, separated by small Fierro marks; a 60s linear loop that pauses on hover and stops under reduced motion. Decorative (aria-hidden); the cartelera carries the same facts.

### Fierro (brand mark)
The "HJ with rocker" brand iron, drawn as one square-capped stroke in currentColor: rojo at rest, naranja on hover. It doubles as the ribbon separator and the centerpiece of the generic flyer.

## Do's and Don'ts

### Do:
- **Do** draw every border, rule and focus ring at the one stroke weight (3px), varying only ceniza alpha (15%, 35%, 40%, 100%).
- **Do** use naranja only for live or interactive heat: hover, focus, ticking seconds, place and hour icons.
- **Do** set dates as stamped display numerals (900, tabular) and keep date, place and hour visible on every event.
- **Do** keep corners square (0px) and surfaces flat; separate with plates and strokes.
- **Do** make every animation honor reduced motion.

### Don't:
- **Don't** round corners or add drop shadows beyond the hero plate's single overlap shadow.
- **Don't** use rojo as small body text on black; keep it to display sizes, fills and marks.
- **Don't** introduce colors outside the owner's four and their derived tints and alphas.
- **Don't** set Big Shoulders in lowercase, or Archivo in tracked capitals beyond the countdown unit labels.


> Herrar (date-stamp hover/focus): color heats ceniza → naranja → rojo **and** the stroke doubles via an inset ring of `--trazo`. Featured events (`destacado`) wear the heated red, doubled stamp at rest.

> Imagery (photos from the page, `src/assets/fotos/`): photos are real corral and chute shots, never stock. Behind content they go grayscale, low opacity and masked into the ground: the hero has a bull close-up on the right at 34% (22% on phones), the cartelera header (title and filters only, gone before the first record) has a bucking bull on the right at 30%, the flyer section has the rider in the chute on the left at 30% (fading toward the flyer tiles), and "¿Organizas?" has the Huitzuco bullring at night multiplied into the red as a duotone. As content, in the "Antes de salir al ruedo" gallery, they show in full color in 3:4 frames with the 3px ceniza stroke; on hover the frame heats to naranja and the photo eases in 4%. On phones the gallery is a horizontal snap row.

> Ferias tradicionales (multi-day town fairs) are their own content type (`src/content/ferias/`). Each one shows as a full-stroke plate on brasa with a wide date-range stamp ("25–30 / DIC"), a live status line in naranja ("Faltan N días", then "¡En fiesta! Día X de N" in rojo), its jaripeos when linked, and a share bar. In the hero, under the plate, "Próximos eventos" lists the next three items (jaripeos in naranja, ferias in rojo). The ribbon mixes jaripeos and ferias by start date.

> Fair pages (`/ferias/<id>/`): a header with the wide range stamp, the live status line, the display name, the place and dates, then "Cómo llegar" (Google Maps, primary) and "Compartir la feria", over the fair's image (or a generic jaripeo photo) faded in grayscale. Below that comes a 4-column grid of 4:5 flyers. Pending slots are dashed frames with a faded Fierro and "Flyer próximamente". Tapping a flyer opens a full-screen dialog viewer on black with a count, prev/next stroke buttons, swipe and Esc. The fair's linked jaripeos follow as stamped records.

> Fair activities: on the home card they are outlined chips (3px ceniza/30, display caps). On the fair page, "Lo que trae la feria" lists them as two-column ruled rows, each led by a red Fierro. A fair that crosses months stacks its stamp as "27 DIC / al / 4 ENE".
