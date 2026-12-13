---
name: Azienda Agricola Pavan
description: Riso coltivato, essiccato e venduto da una sola famiglia a Garbagna Novarese, dal campo alla tavola.
colors:
  fondo: "#f8f7f4"
  fondo-2: "#eaece7"
  carta: "#ffffff"
  fondo-foto: "#f1f2ee"
  inchiostro: "#19241c"
  inchiostro-2: "#535e56"
  inchiostro-3: "#737b75"
  linea: "rgba(25, 36, 28, 0.12)"
  linea-forte: "rgba(25, 36, 28, 0.26)"
  verde: "#2d4533"
  verde-scuro: "#223627"
  verde-notte: "#1d2b20"
  azione: "#2d4533"
  azione-scuro: "#223627"
  su-azione: "#f8f7f4"
  salvia: "#6b7f5e"
  salvia-chiaro: "#e3e7df"
  caldo: "#eee8dc"
  caldo-bordo: "#d8cfbd"
  piede-testo: "#f8f7f4"
  piede-testo-2: "#c3cec6"
  errore: "#9b2f22"
typography:
  display:
    fontFamily: "Castoro, Iowan Old Style, Georgia, serif"
    fontSize: "clamp(2.75rem, 6.2vw, 4.75rem)"
    fontWeight: 400
    lineHeight: 1.12
    letterSpacing: "-0.02em"
  headline:
    fontFamily: "Castoro, Iowan Old Style, Georgia, serif"
    fontSize: "clamp(2rem, 3.6vw, 2.875rem)"
    fontWeight: 400
    lineHeight: 1.12
    letterSpacing: "-0.01em"
  lede:
    fontFamily: "Castoro, Iowan Old Style, Georgia, serif"
    fontSize: "1.5rem"
    fontWeight: 400
    lineHeight: 1.4
  title:
    fontFamily: "Castoro, Iowan Old Style, Georgia, serif"
    fontSize: "1.375rem"
    fontWeight: 400
    lineHeight: 1.25
    letterSpacing: "-0.01em"
  body:
    fontFamily: "Hanken Grotesk, Segoe UI, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.6
  body-small:
    fontFamily: "Hanken Grotesk, Segoe UI, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: 1.5
  label:
    fontFamily: "Hanken Grotesk, Segoe UI, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 600
    lineHeight: 1
    letterSpacing: "0.06em"
  price:
    fontFamily: "Hanken Grotesk, Segoe UI, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 700
    lineHeight: 1.3
    fontFeature: "tnum"
rounded:
  s: "4px"
  m: "10px"
  l: "18px"
  pill: "999px"
  round: "50%"
spacing:
  margine: "clamp(20px, 4vw, 40px)"
  sezione: "clamp(72px, 9vw, 120px)"
  gap-s: "12px"
  gap-m: "20px"
  gap-l: "32px"
  gap-xl: "40px"
  larghezza: "1200px"
  testata: "76px"
components:
  button-primary:
    backgroundColor: "{colors.azione}"
    textColor: "{colors.su-azione}"
    typography: "{typography.label}"
    rounded: "{rounded.s}"
    padding: "0 22px"
    height: "48px"
  button-primary-hover:
    backgroundColor: "{colors.azione-scuro}"
  button-outline:
    backgroundColor: "transparent"
    textColor: "{colors.verde}"
    typography: "{typography.label}"
    rounded: "{rounded.s}"
    padding: "0 22px"
    height: "48px"
  button-outline-hover:
    backgroundColor: "{colors.verde}"
    textColor: "#ffffff"
  button-on-photo:
    backgroundColor: "transparent"
    textColor: "#ffffff"
    typography: "{typography.label}"
    rounded: "{rounded.s}"
    padding: "0 22px"
    height: "48px"
  add-button:
    backgroundColor: "{colors.azione}"
    textColor: "{colors.su-azione}"
    rounded: "{rounded.round}"
    size: "40px"
  add-button-hover:
    backgroundColor: "{colors.azione-scuro}"
  add-button-disabled:
    backgroundColor: "{colors.linea}"
    textColor: "{colors.inchiostro-2}"
  product-card:
    backgroundColor: "{colors.carta}"
    textColor: "{colors.inchiostro}"
    rounded: "{rounded.m}"
    padding: "16px"
  product-tag:
    backgroundColor: "{colors.carta}"
    textColor: "{colors.inchiostro}"
    rounded: "{rounded.s}"
    padding: "4px 10px"
  product-tag-sold-out:
    backgroundColor: "{colors.inchiostro}"
    textColor: "{colors.carta}"
    rounded: "{rounded.s}"
    padding: "4px 10px"
  filter-chip:
    backgroundColor: "{colors.carta}"
    textColor: "{colors.inchiostro}"
    rounded: "{rounded.pill}"
    padding: "0 16px"
    height: "38px"
  filter-chip-active:
    backgroundColor: "{colors.verde}"
    textColor: "#ffffff"
  input:
    backgroundColor: "#ffffff"
    textColor: "{colors.inchiostro}"
    typography: "{typography.body}"
    rounded: "{rounded.s}"
    padding: "12px 14px"
  step-marker:
    backgroundColor: "{colors.fondo}"
    textColor: "{colors.verde}"
    rounded: "{rounded.round}"
    size: "64px"
  story-panel:
    backgroundColor: "{colors.fondo-2}"
    rounded: "{rounded.l}"
    padding: "clamp(28px, 5vw, 56px)"
  info-band:
    backgroundColor: "{colors.verde}"
    textColor: "#ffffff"
    padding: "28px 0"
  footer:
    backgroundColor: "{colors.verde-notte}"
    textColor: "{colors.fondo}"
    padding: "64px 0 48px"
---

# Design System: Azienda Agricola Pavan

## Overview

**Creative North Star: "La filiera in fila"**

The site walks one family's chain in the order it happens: campo, riseria, negozio, tavola. The visual system is a farm-direct marketplace on a cool rice-white ground: full-bleed photographs of their own fields and shop, a desaturated pine green for every action, a regular-weight book serif for headings that reads like a printed label, and a plain grotesk for the practical facts. Density is moderate and generous at section level (72-120px between sections), tight inside the working parts (shop grid, cart, info strips).

The world is photographic first. Pages open on a dark-scrimmed image or video with white type over the left third; everything below sits on the pale ground, alternating with a pale sage-stone band (`fondo-2`) so the reader feels the sections change without rules or boxes. Graphic devices are few and repeated: thin line icons, circles (step markers, icon buttons), a horizontal "binario" line that joins the four steps of the chain, and a single dark block: the footer.

It rejects the generic agriturismo page: no sunset stock, no gold-gradient luxury, no vague "tradizione" ornaments. Every image is meant to be the family's own field, riseria, shop or boxes.

**Key Characteristics:**
- Paper-white ground (`fondo`), sage-stone bands; no meadow green, no pistachio.
- One action color: pine (`verde`), darkening on hover.
- Castoro at weight 400 only, for headings, product names, step titles, quotes and short facts.
- Hanken Grotesk for body, labels, prices and UI.
- Thin line icons (1.25-1.5 stroke, round caps), always inline SVG.
- Circles as the recurring silhouette; small, quiet radii everywhere else.
- No card shadows: surfaces separate by ground and 1px hairlines.

## Colors

"Botanico Profondo" (Dec 2026, replaces the bright-green palette): the rice-field green kept as identity but desaturated, sober and modern. Every color is a custom property in `:root`; nothing is hardcoded elsewhere except white over photographs.

### Primary
- **Verde Pino** (`verde`, #2d4533): primary buttons (light `su-azione` label, 9.75:1), the Shop nav button border and fill, selected format chips, cart count, step markers, line icons, arrow links, focus ring, `theme-color`. The site's one voice. `azione` is an alias of it.
- **Verde Pino Scuro** (`verde-scuro`, #223627): hover and pressed state of anything in `verde`. Never used at rest.
- **Verde Notte** (`verde-notte`, #1d2b20): the footer ground only, the one dark block on every page. Text `piede-testo` (#f8f7f4) for heads, `piede-testo-2` (#c3cec6) for text and links, white on hover.

### Accent
- **Salvia** (`salvia`, #6b7f5e): discreet accent for borders, icons and scrollbar. At 3.7-4.3:1 it never carries small text.
- **Salvia Chiaro** (`salvia-chiaro`, #e3e7df): badge ground (section eyebrows, with `verde` text), text selection, input focus halo.
- **Caldo** (`caldo`, #eee8dc) and **Caldo Bordo** (#d8cfbd): the one warm neutral, for the Razza 77 highlight (varieties cell, Slow Food badge) with `verde` text. One per view.

### Neutral
- **Bianco Carta** (`fondo`, #f8f7f4): page ground, header at rest when not over a photo (96%), mobile menu panel, fill inside step markers.
- **Pietra Salvia** (`fondo-2`, #eaece7): full-width bands ("Dal campo alla tavola", the pre-footer), info strip, map placeholder, skeleton loaders, stepper hover.
- **Fondo Foto** (`fondo-foto`, #f1f2ee): the only ground of a product card, behind the packshot.
- **Carta** (`carta`, #ffffff): inputs, forms, the "dove ci trovi" panel, cart drawer, tags on photos.
- **Inchiostro** (#19241c): headings and primary text; sold-out tag ground. **Inchiostro 2** (#535e56, 5.7:1 on `fondo-2`): secondary text, captions. **Inchiostro 3** (#737b75): placeholders, input borders, unlit icons, disabled states.
- **Linea** (rgba(25, 36, 28, .12)): every hairline. **Linea forte** (.26): hover borders, the grey track of the timeline.
- **Errore** (`errore`): field error border and message, cart remove hover. Nothing else.

### Named Rules
**The Pine Rule.** One action color: `verde`. Primary buttons are filled pine with a paper-white label; secondary actions are 1px pine outlines that fill on hover; the header Shop button is an outline that fills only on hover or on the Shop page (on a photo: 75% white outline, fills paper-white with pine text). No meadow green, no pistachio, no bright CTA anywhere.

**The Paper, Not Cream Rule.** Grounds stay neutral (`fondo`, `fondo-2`, `carta`). The warm `caldo` appears only on the Razza 77 highlight; it never becomes a section or page background.

**The Photo Scrim Rule.** White type over a photograph always sits on a dark `inchiostro` scrim (color-mix of `inchiostro` at 45-82%), strongest on the side or bottom where the text is. No white text on an unscrimmed image.

## Typography

**Display Font:** Castoro (with Iowan Old Style, Georgia, serif)
**Body Font:** Hanken Grotesk (with Segoe UI, sans-serif)

**Character:** A bookish, slightly rustic serif at a single regular weight against a clean, friendly grotesk. The serif names things (places, steps, products, varieties); the grotesk explains and operates. Both are self-hosted woff2 with latin and latin-ext subsets.

### Hierarchy
- **Display** (400, clamp(2.75rem, 6.2vw, 4.75rem), 1.12, -0.02em): the one h1 per page, over the opening photo or video, max ~11ch wide on the home hero.
- **Headline** (400, clamp(2rem, 3.6vw, 2.875rem), 1.12): section titles (h2). Balanced wrapping.
- **Lede** (400 Castoro, 1.5rem, 1.4, max 34ch): the opening sentence of a long prose chapter on inner pages.
- **Title** (400, 1.375rem, 1.25): h3, step titles, form titles. Smaller Castoro (1.0625-1.3125rem) names products, varieties, market towns, gallery captions and info-strip facts.
- **Body** (400, 1.0625rem desktop / 1rem under 600px, 1.6): running text, 46-64ch max; secondary paragraphs in `inchiostro-2`.
- **Body small** (400, 0.8125-0.9375rem): captions, metadata, table cells, footer.
- **Label** (600, 0.875rem, 0.06em, uppercase): button text only. A smaller uppercase variant (700, 0.6875-0.75rem, 0.08-0.1em) is used for product tags, footer column headings and table column heads.
- **Price** (700, 1.0625rem, tabular numerals): prices, cart totals, counts.

### Named Rules
**The Regular Weight Rule.** Castoro is only ever set at 400. Emphasis in the serif comes from size and color (`verde` for generations), never bold or italic synthesis.

**The Serif Names, Sans Works Rule.** Castoro for names and titles, Hanken Grotesk for sentences, numbers and controls. Prices, phone numbers and hours are never in the serif.

## Layout

A single centered container (`larghezza`, 1200px) with fluid side margins (`margine`). Sections stack with fluid vertical padding (`sezione`) and alternate `fondo` / `fondo-2` backgrounds; the boundary is the color change, not a rule.

Page rhythm: full-bleed opening (home: video at min(100svh, 920px); inner pages: 560px photo cover with anchor pills to "chi siamo / cosa facciamo / dove ci trovi"), then content sections, then the green info band and footer. Practical facts (address, hours, phone, shipping) appear in a four-column strip right under the home hero and again in the band before the footer.

Recurring grids:
- **Gallery:** 5-panel horizontal expanding accordion (`flex`, 10px gaps, `clamp(380px, 38vw, 480px)` height); first panel ("Primavera") starts expanded (`flex-grow: 3`) while the rest stay at `1`, and hovering, focusing, or tapping any panel expands it to `3` while shrinking the others back to `1` (vertical accordion under 900px).
- **Dal campo alla tavola (filiera):** a full-width `fondo-2` band (no rounded container, no cards). Four pillars in a row (one column under 900px), separated by 1px `linea` rules: vertical between columns on desktop, horizontal between pillars on phones. Each pillar: a 56px circle on `fondo` with a 1px `verde` ring and the line icon (48px on phones), centred over its column; a 1px track to the next circle (`linea-forte`, filled by `verde`); below it the season label, Castoro title, text and arrow link, links pinned to the bottom so they line up. First time the section is 35% in view the pillars light up in sequence, 0.5s apart: ring, track fills left to right (top to bottom on phones), text rises 14px and fades in while the icon draws its strokes with the same delay and duration (0.6s), and the circle gives a small 1.1 pop. The last pillar's bowl is an inline SVG whose three steam wisps keep rising after it arrives (2.6-3.1s loops out of phase; the only looping motion on the page). Plays once, forward only; without JS or with reduced motion everything is simply shown (js/site.js arms it with `.is-armed`, then `.is-on`).
- **Cosa trovi da noi (mosaico):** a square-cornered photo mosaic, the one place photos have no radius (user request, Dec 2026). Desktop: 4 columns (1.25fr 1fr 1fr 1.25fr), two rows of 200-260px, 10px gaps; Riso and Preparati are tall tiles at the ends, the other four fill the middle. Each tile: cover photo, the Photo Scrim from the bottom (.82 to 0 at 64%), Castoro name and a small detail bottom-left in white, a white arrow that slides in on hover/focus while the photo zooms to 1.05. Under 900px: 2 columns, Riso and Preparati full width, no arrow. No circular photos (rejected by the user).
- **Products:** auto-fill min 240px, 20px gaps; a 4-up row variant on the home page; 2-up with 12px gaps on phones.
- **Chapter:** 4fr sticky title column / 8fr prose column on inner pages.
- **Story panel:** 5fr text / 7fr photos (or inverted), photos as a 3-up portrait strip.
- **Ruled grids:** tables of varieties and shop services draw their gutters as 1px `linea` gaps inside a bordered, rounded frame.

Breakpoints at 1080px (grids reduce), 900px (header collapses to menu button, all two-column layouts stack, step line removed), 600px (single column, smaller body text). Header is fixed at 76px (68px under 900px); content below a non-photo header is offset by that height.

## Elevation & Depth

Mostly flat with tonal layering: `fondo` page, `fondo-2` bands and panels, `carta` raised surfaces bounded by a 1px `linea` border. Nothing on the page casts a shadow, product cards included: they separate by ground and hairlines. Only overlays (mobile menu, cart drawer) get one ambient shadow in `inchiostro`.

### Shadow Vocabulary
- **Menu drop** (`0 24px 40px -24px`, `inchiostro` at 40%): mobile menu panel.
- **Drawer** (`-16px 0 48px`, `inchiostro` at 18%): cart drawer.

### Named Rules
**The Flat Page Rule.** Nothing lifts or casts a shadow except overlays. Panels, strips, forms and text blocks stay flat and are separated by tone or a hairline.

## Shapes

Quiet, small radii: 4px (`s`) on buttons, inputs, tags, thumbnails; 10px (`m`) on photos, product cards, ruled grids; 18px (`l`) on large panels (story panel, "dove ci trovi", contact form, product box). Pills (999px) for filter chips, anchor chips on photo covers and the cart count. The circle is the signature silhouette for controls and markers, never for photos: step markers, the add-to-cart button, icon buttons and carousel arrows. Borders are always 1px `linea` hairlines, except the 2px `verde` ring on step markers. Photos are cropped with object-fit: cover and never framed or outlined.

## Components

### Buttons
Solid, small-cornered, uppercase and calm.
- **Shape:** gently squared (4px), min height 48px, 22px side padding, 10px gap to a trailing arrow icon.
- **Primary:** `verde` fill, white label (600, 0.875rem, uppercase, 0.06em). Hover to `verde-scuro`; the arrow icon slides 3px right.
- **Outline:** transparent with a 1px `verde` border and `verde` text; hover fills `verde` with white text. Used as the secondary action on light grounds ("Chiama", "Ricarica").
- **On photo:** transparent with a white 70% border and white text; hover adds a 12% white wash. Only as the secondary action next to a primary over a scrimmed photo.
- **Focus:** 2px `verde` outline, 3px offset, site-wide.

### Arrow link
Text link in `verde`, 600, 0.9375rem, underlined by a 1px border on the text only, with a trailing line arrow that moves 4px right on hover. The standard "go deeper" link at section heads and under each chain step.

### Chips
- **Filter chips (shop):** 38px pills, `carta` ground, 1px `linea` border, 500 weight. Hover turns the border `verde`; pressed state (`aria-pressed="true"`) fills `verde` with white text.
- **Anchor chips (photo covers):** pills in 14% white with a 35% white border over the scrim; hover to 26% white.

### Product card
The shop's unit, modeled on a packshot card.
- **Frame:** no border, no shadow, no background: the card sits on the page ground. Only the photo has a ground: a square 10px-radius panel in `fondo-foto` (#f1f2ee) with the packshot contained (multiply blend), zooming to 1.04 on hover. Tag top-left on the photo; "Esaurito" inverted.
- **Body:** Castoro name (1.25rem), no description, then format chips (one option, up to 4 values: 30px, 4px radius, 1px `linea` border; selected filled `verde` with paper-white text), price 1.25rem 700 for the chosen format.
- **Buy row:** a bordered quantity stepper (−, count, +) and a squared primary button "Aggiungi" with cart icon, the same family as the product page's "Aggiungi al carrello". Under 270px of card width the price takes its own line and the button stretches; under 200px the button shows the icon only (it keeps its aria-label). Products with several options or more than 4 variants get a "Scegli" button to the product page instead.
- **Hover:** the packshot zooms; the card itself does not move. The whole card links via the title's stretched pseudo-element; chips and buy row sit above it.
- **Loading / sold out:** skeleton shimmer; sold-out photo grayscale at 60% and a disabled "Esaurito" button.

### Product page
Built by us from Shopify data (`client.product.fetch`), not the Buy Button product component.
- **Layout:** two columns (1.15fr gallery / 1fr info), stacked under 900px. No panel around it: it sits on `fondo`.
- **Gallery:** 5:4 photo on `fondo-foto` (#f2f2ef, neutral: product photos never sit on green), 10px radius; images under 700px wide are shown whole (contain, multiply) instead of being enlarged. Thumbnails 4:3, 4px radius, selected one ringed in `verde`.
- **Info:** Castoro name, then the description's first line, whole, as a Castoro lede; price 2rem 700 with per-kg or pack size beside it, format chips (radio inputs; selected = `verde` 2px ring and `verde` text, never a green fill, because choosing is not committing), quantity stepper, subtotal, full-width primary button that adds and opens the cart, two facts with line icons above a hairline.
- **Description:** the Shopify description is read line by line, whatever its markup. Line 1 is the subtitle. Lines before the first section become "Descrizione". A section starts at a short line with no "Voce: valore" shape and no final period, followed by a "Voce: valore" line. No panel, no background: one row per section, Castoro title in a 1fr left column and content in a 3fr right column (stacked under 900px), rows separated by 1px `linea` hairlines (one above the first, one under each). Every row is collapsible: the title is a button (aria-expanded) with a 36px white circle chevron at the far right that flips when open; the first section starts open, the rest closed; a closed row is clickable across its whole width, an open one only on title and chevron (so text stays selectable); the content opens with a grid-rows 0fr→1fr transition and is `inert` while closed. "Voce: valore" lines become a grid of cells (min 150px, 118px on phones): small uppercase `inchiostro-2` label above, 600-weight value below; values over 38 characters span the whole row at regular weight; "(di cui …: …)" becomes its own cell in lighter text. The "Altri prodotti" section after it keeps the page ground and drops its top padding (`sezione--dopo`).

### Inputs / Fields
- **Style:** white ground, 1px `inchiostro-3` border (3:1, so the field edge stays identifiable), 4px radius, 12px 14px padding, body font at 1rem. Labels above in 600 0.875rem.
- **Focus:** border turns `verde` with a 3px `salvia` halo at 30%; no outline.
- **Error:** border and message in `errore`; empty error slots collapse.

### Navigation
Fixed header, 76px. On pages that open on a photo it is transparent with white text and the light logo, and turns solid (`fondo` at 96%, `linea` bottom border, dark logo) once scrolled. Links are 500 0.9375rem with a 1px underline that draws in from the left on hover and stays for the current page. "Shop" is set apart as a light 4px button with a 1px `verde` border and `verde` text that fills `verde` only on hover or on the Shop page; over a photo the border is 75% white and it fills `fondo` with `verde` text. Cart is a 44px round icon button with a `verde` count pill (paper-white with pine number over a photo) that pops when items are added. Under 900px the links move into a drop-down panel on `fondo` with full-width rows divided by hairlines and the Shop link as a full-width pine outline, filled when hovered or current.

### Info strip and pre-footer
- **Info strip:** under the home hero, on `fondo-2`, four facts (address, hours, phone, shipping) each with a 28px `verde` line icon, a Castoro fact and a small grotesk detail, separated by 1px `linea` vertical rules.
- **Pre-footer:** light `fondo-2` band with a 1px `linea` top border and three service facts (shipping, Satispay, phone orders): 34px `inchiostro` line icons, `inchiostro` text, `inchiostro-2` details, `linea` dividers. It is not green: the footer is the only dark block.

### Footer
`verde-notte` ground, four columns (logo and one-line description, pages, shop address/hours, contacts), small uppercase `piede-testo` column heads, `piede-testo-2` text and links that go white and underlined on hover, a bottom line with copyright and photo/video credits.

## Do's and Don'ts

### Do:
- **Do** use pine `verde` (#2d4533, paper-white label) for every primary action, and as outline for secondary ones; `salvia` only for borders, icons and badge grounds.
- **Do** keep the grounds neutral: `fondo` (#f8f7f4) for pages, `fondo-2` (#eaece7) for bands, `carta` (#ffffff) for inputs and panels.
- **Do** set every Castoro heading at weight 400; carry emphasis with size, color or position.
- **Do** draw icons as inline SVG line art (24px viewBox, 1.25-1.5 stroke, round caps and joins, `currentColor`).
- **Do** use circles for step markers and icon buttons, never to crop photos; 4/10/18px radii for everything else.
- **Do** separate sections by alternating `fondo` / `fondo-2`, and separate items inside a panel with 1px `linea` hairlines.
- **Do** put white type over photographs only on the dark `inchiostro` scrim, text on the left third or bottom.
- **Do** keep address, hours and phone visible within one scroll on every page (info strip, pre-footer, "dove ci trovi").
- **Do** use the expo-out easing (cubic-bezier(.16, 1, .3, 1)) for movement and honor reduced motion.

### Don't:
- **Don't** warm the page ground to cream or beige; `caldo` is for the Razza 77 highlight, not a surface. Don't bring back meadow green (#36840f), pistachio (#d9efc0) or a green pre-footer.
- **Don't** set Castoro bold or italic, or use it for prices, numbers or form controls.
- **Don't** add a second action color, gradients on buttons, or gold/metallic treatments.
- **Don't** use hard offset shadows, card shadows or card borders; only the mobile menu and the cart drawer cast a shadow.
- **Don't** use emoji, icon fonts or filled glyph icons.
- **Don't** use stock sunset or generic countryside imagery; photos are the family's own fields, riseria, shop and boxes.
