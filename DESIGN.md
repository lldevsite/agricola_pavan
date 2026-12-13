---
name: Azienda Agricola Pavan
description: Riso coltivato, essiccato e venduto da una sola famiglia a Garbagna Novarese, dal campo alla tavola.
colors:
  fondo: "#f4f5ef"
  fondo-2: "#e7ebdc"
  carta: "#fbfcf8"
  inchiostro: "#1d2618"
  inchiostro-2: "#4a5443"
  linea: "#d6dbc9"
  verde: "#3d5a24"
  verde-scuro: "#2e4519"
  verde-notte: "#21321a"
  foglia: "#8db85a"
  paglia-chiaro: "#f1e7c6"
  paglia-testo: "#6b4f10"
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
    backgroundColor: "{colors.verde}"
    textColor: "#ffffff"
    typography: "{typography.label}"
    rounded: "{rounded.s}"
    padding: "0 22px"
    height: "48px"
  button-primary-hover:
    backgroundColor: "{colors.verde-scuro}"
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
    backgroundColor: "{colors.verde}"
    textColor: "#ffffff"
    rounded: "{rounded.round}"
    size: "40px"
  add-button-hover:
    backgroundColor: "{colors.verde-scuro}"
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

The site walks one family's chain in the order it happens: campo, riseria, negozio, tavola. The visual system is a farm-direct marketplace on a cool rice-white ground: full-bleed photographs of their own fields and shop, deep paddy green for every action, a regular-weight book serif for headings that reads like a printed label, and a plain grotesk for the practical facts. Density is moderate and generous at section level (72-120px between sections), tight inside the working parts (shop grid, cart, info strips).

The world is photographic first. Pages open on a dark-scrimmed image or video with white type over the left third; everything below sits on the pale ground, alternating with a slightly greener band (`fondo-2`) so the reader feels the sections change without rules or boxes. Graphic devices are few and repeated: thin line icons, circles (category photos, step markers, add-to-cart), a horizontal "binario" line that joins the four steps of the chain, and one solid green band before a dark-green footer.

It rejects the generic agriturismo page: no sunset stock, no gold-gradient luxury, no vague "tradizione" ornaments. Every image is meant to be the family's own field, riseria, shop or boxes.

**Key Characteristics:**
- Cool rice-white ground (`fondo`), never cream.
- One action color: paddy green (`verde`), darkening on hover.
- Castoro at weight 400 only, for headings, product names, step titles, quotes and short facts.
- Hanken Grotesk for body, labels, prices and UI.
- Thin line icons (1.25-1.5 stroke, round caps), always inline SVG.
- Circles as the recurring silhouette; small, quiet radii everywhere else.
- Soft, ambient shadows only on things you can pick up (category photos, product cards on hover).

## Colors

A cool, green-tinted neutral field with one deep green for action and a straw accent kept for a single kind of emphasis.

### Primary
- **Verde Risaia** (`verde`): every primary action (buttons, add-to-cart circle, active filter chip, Shop nav pill on hover), step markers, line icons, inline links with arrow, the green info band, `theme-color`. The site's one voice.
- **Verde Risaia Scuro** (`verde-scuro`): hover and pressed state of anything in `verde`. Never used at rest.
- **Verde Notte** (`verde-notte`): the footer ground only. Footer text sits on it at 78% (`fondo` with alpha) and links go to white on hover.

### Secondary
- **Foglia** (`foglia`): the logo's leaf green, used as a mark, not a surface: text selection highlight, and the focus ring on the dark footer where `verde` would vanish.

### Tertiary
- **Paglia Chiaro** (`paglia-chiaro`): the background of one highlighted cell in a grid (the Razza 77 variety in the varieties table). One per view.
- **Paglia Testo** (`paglia-testo`): readable straw for small text: the caption inside a straw cell (Razza 77 in the varieties grid).

### Neutral
- **Bianco Riso** (`fondo`): page ground, header at rest when not over a photo (at 96% opacity), mobile menu panel, fill inside step markers.
- **Fascia** (`fondo-2`): alternating section band, info strip under the hero, story panels, image placeholders and skeleton loaders.
- **Carta** (`carta`): raised surfaces: product cards, forms, the "dove ci trovi" panel, cart drawer, tags on photos.
- **Inchiostro** (`inchiostro`): headings and primary text; also the sold-out tag ground.
- **Inchiostro 2** (`inchiostro-2`): secondary text, captions, metadata, table cells.
- **Linea** (`linea`): every hairline (1px): header bottom edge, card borders, table rules, grid gutters drawn as 1px gaps, disabled button ground.
- **Errore** (`errore`): field error border and message, cart remove hover. Nothing else.

### Named Rules
**The One Green Rule.** Anything clickable that commits (buy, add, go, call) is `verde`; anything that is not an action does not use `verde` as a fill. Icons and arrow links may carry it as stroke or text.

**The Rice, Not Cream Rule.** The page ground stays cool (`fondo`, `fondo-2`, `carta`). Warm straw appears only as `paglia-chiaro` on a single highlighted cell; it never becomes a section or page background.

**The Photo Scrim Rule.** White type over a photograph always sits on a dark green-black scrim (rgba(18, 26, 12, .45-.72)), strongest on the side or bottom where the text is. No white text on an unscrimmed image.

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
- **Gallery:** 1.4fr / 1fr / 1fr with the first image spanning two 280px rows; 12px gaps.
- **Chain steps:** four equal columns joined by a 2px line at marker height.
- **Categories:** six circular photos in a row; 3 at 1080px, 2 at 600px.
- **Products:** auto-fill min 240px, 20px gaps; a 4-up row variant on the home page; 2-up with 12px gaps on phones.
- **Chapter:** 4fr sticky title column / 8fr prose column on inner pages.
- **Story panel:** 5fr text / 7fr photos (or inverted), photos as a 3-up portrait strip.
- **Ruled grids:** tables of varieties and shop services draw their gutters as 1px `linea` gaps inside a bordered, rounded frame.

Breakpoints at 1080px (grids reduce), 900px (header collapses to menu button, all two-column layouts stack, step line removed), 600px (single column, smaller body text). Header is fixed at 76px (68px under 900px); content below a non-photo header is offset by that height.

## Elevation & Depth

Mostly flat with tonal layering: `fondo` page, `fondo-2` bands and panels, `carta` raised surfaces bounded by a 1px `linea` border. Shadows are soft, low-opacity and green-black, and they mean "this can be picked up": they sit under circular category photos and appear on product cards only on hover, paired with a small lift. Overlays (mobile menu, cart drawer) get one larger ambient shadow.

### Shadow Vocabulary
- **Category rest** (`box-shadow: 0 10px 24px -14px rgba(29, 38, 24, .55)`): circular category photos at rest.
- **Category lift** (`box-shadow: 0 18px 30px -16px rgba(29, 38, 24, .6)`): same, on hover, with translateY(-4px).
- **Card lift** (`box-shadow: 0 16px 32px -20px rgba(29, 38, 24, .45)`): product card on hover, with translateY(-3px).
- **Menu drop** (`box-shadow: 0 24px 40px -24px rgba(18, 26, 12, .4)`): mobile menu panel.
- **Drawer** (`box-shadow: -16px 0 48px rgba(18, 26, 12, .18)`): cart drawer.

### Named Rules
**The Lift Means Pick-Up Rule.** Only products and category entries lift. Panels, strips, forms and text blocks stay flat and are separated by tone or a hairline.

## Shapes

Quiet, small radii: 4px (`s`) on buttons, inputs, tags, thumbnails; 10px (`m`) on photos, product cards, ruled grids; 18px (`l`) on large panels (story panel, "dove ci trovi", contact form, product box). Pills (999px) for filter chips, anchor chips on photo covers and the cart count. The circle is the signature silhouette: category photos, step markers, the add-to-cart button, icon buttons and carousel arrows. Borders are always 1px `linea` hairlines, except the 2px `verde` ring on step markers. Photos are cropped with object-fit: cover and never framed or outlined.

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
The shop's unit. `carta` ground, 1px `linea` border, 10px radius, overflow hidden.
- **Photo:** 4:3, cover; zooms to 1.04 on card hover. Empty state shows a thin photo icon on `fondo-2`.
- **Tag:** top-left on the photo, `carta` pill-ish (4px) with uppercase 700 0.6875rem text; product type, or "Esaurito" inverted to `inchiostro` ground.
- **Body:** Castoro name (1.1875rem), small secondary line, then a footer row with tabular price left and a 40px round `verde` add button right (plus icon, swaps to a check when added; disabled in `linea`). The whole card is a link via the title's stretched pseudo-element; the add button sits above it.
- **Hover:** border darkens slightly, card lift shadow, -3px.
- **Loading:** skeleton cards with a shimmering `fondo-2` gradient.
- **Sold out:** photo grayscale at 60% opacity.

### Product page
Built by us from Shopify data (`client.product.fetch`), not the Buy Button product component.
- **Layout:** two columns (1.15fr gallery / 1fr info), stacked under 900px. No panel around it: it sits on `fondo`.
- **Gallery:** 5:4 photo on `fondo-2`, 10px radius; images under 700px wide are shown whole (contain, multiply) instead of being enlarged. Thumbnails 4:3, 4px radius, selected one ringed in `verde`.
- **Info:** Castoro name, then the description's first line, whole, as a Castoro lede; price 2rem 700 with per-kg or pack size beside it, format chips (radio inputs; selected = `verde` 2px ring and `verde` text, never a green fill, because choosing is not committing), quantity stepper, subtotal, full-width primary button that adds and opens the cart, two facts with line icons above a hairline.
- **Description:** the Shopify description is read line by line, whatever its markup (paragraphs, line breaks, lists). Line 1 is the subtitle. Lines before the first section become "Descrizione". A section starts at a short line with no "Voce: valore" shape and no final period, followed by a "Voce: valore" line; its lines become hairline-ruled rows (label in `inchiostro-2`, value in `inchiostro`), with "(di cui …: …)" split into an indented sub-row. Blocks flow in two balanced CSS columns under a hairline (one column under 900px). Category metafields from `METAFIELD_SCHEDA` (`js/shop.js`) add an "Altre informazioni" block when they can be read.

### Inputs / Fields
- **Style:** white ground, 1px light green-grey border, 4px radius, 12px 14px padding, body font at 1rem. Labels above in 600 0.875rem.
- **Focus:** border turns `verde` with a 3px `verde` halo at 18% opacity; no outline.
- **Error:** border and message in `errore`; empty error slots collapse.

### Navigation
Fixed header, 76px. On pages that open on a photo it is transparent with white text and the light logo, and turns solid (`fondo` at 96%, `linea` bottom border, dark logo) once scrolled. Links are 500 0.9375rem with a 1px underline that draws in from the left on hover and stays for the current page. "Shop" is set apart as an outlined 4px button that fills `verde` on hover/current (white on photo). Cart is a 44px round icon button with a `verde` count pill that pops when items are added. Under 900px the links move into a drop-down panel on `fondo` with full-width rows divided by hairlines and the Shop link as a full green button.

### Chain steps (signature)
Four steps in a row, each with a 64px circle marker (2px `verde` ring, `verde` line icon, filled with the section ground so the connecting line passes behind it), a Castoro title (no label above it: the season lives in the sentence), a short paragraph and an arrow link. A 2px `linea` line joins the markers; a `verde` copy of it draws left to right as the row scrolls into view (scroll-driven animation, skipped under reduced motion). Inner pages use the same marker vertically (56px circles joined by a 2px line) for process lists.

### Info strip and green band
- **Info strip:** under the home hero, on `fondo-2`, four facts (address, hours, phone, shipping) each with a 28px `verde` line icon, a Castoro fact and a small grotesk detail, separated by 1px `linea` vertical rules.
- **Green band:** solid `verde` band before the footer with three service facts (shipping, Satispay, phone orders), 34px white line icons, white text and 22% white dividers.

### Footer
`verde-notte` ground, four columns (logo and one-line description, pages, shop address/hours, contacts), small uppercase white column heads, links that go white and underlined on hover, a bottom line with copyright and photo/video credits.

## Do's and Don'ts

### Do:
- **Do** use `verde` (#3d5a24) for every primary action and nothing decorative; hover to `verde-scuro`.
- **Do** keep the ground cool: `fondo` (#f4f5ef) for pages, `fondo-2` (#e7ebdc) for alternating bands, `carta` (#fbfcf8) for raised surfaces.
- **Do** set every Castoro heading at weight 400; carry emphasis with size, color or position.
- **Do** draw icons as inline SVG line art (24px viewBox, 1.25-1.5 stroke, round caps and joins, `currentColor`).
- **Do** use circles for categories, step markers and add-to-cart; 4/10/18px radii for everything else.
- **Do** separate sections by alternating `fondo` / `fondo-2`, and separate items inside a panel with 1px `linea` hairlines.
- **Do** put white type over photographs only on the dark green-black scrim, text on the left third or bottom.
- **Do** keep address, hours and phone visible within one scroll on every page (info strip, green band, "dove ci trovi").
- **Do** use the expo-out easing (cubic-bezier(.16, 1, .3, 1)) for movement and honor reduced motion.

### Don't:
- **Don't** warm the page ground to cream or beige; straw (`paglia-chiaro`) is for one highlighted cell, not a surface.
- **Don't** set Castoro bold or italic, or use it for prices, numbers or form controls.
- **Don't** add a second action color, gradients on buttons, or gold/metallic treatments.
- **Don't** use hard offset shadows or shadows on flat panels; only pick-up items (products, categories) lift.
- **Don't** use emoji, icon fonts or filled glyph icons.
- **Don't** use stock sunset or generic countryside imagery; photos are the family's own fields, riseria, shop and boxes.
