---
name: Help24
description: Kenya's marketplace for local services, shown as the app itself at poster scale.
colors:
  page: "#FAF9F7"
  surface: "#F4F2EE"
  card: "#FFFFFF"
  border: "#E3E0D9"
  border-strong: "#928D83"
  action: "#12161A"
  on-action: "#FFFFFF"
  accent: "#E8A33D"
  on-accent: "#12161A"
  primary: "#96620A"
  text-primary: "#12161A"
  text-secondary: "#585F66"
  text-tertiary: "#686F77"
  success: "#0B7A4B"
  info: "#1F5FBF"
  error: "#C22B22"
  chat-outgoing: "#80560C"
typography:
  display-poster:
    fontFamily: "Bricolage Grotesque, Inter, system-ui, sans-serif"
    fontSize: "clamp(3.6rem, 14.5vw, 11.5rem)"
    fontWeight: 800
    lineHeight: 0.86
    letterSpacing: "-0.035em"
  display:
    fontFamily: "Bricolage Grotesque, Inter, system-ui, sans-serif"
    fontSize: "clamp(2.9rem, 7.4vw, 5.9rem)"
    fontWeight: 700
    lineHeight: 0.94
    letterSpacing: "-0.035em"
  headline:
    fontFamily: "Bricolage Grotesque, Inter, system-ui, sans-serif"
    fontSize: "clamp(2.25rem, 5.4vw, 4rem)"
    fontWeight: 700
    lineHeight: 0.98
    letterSpacing: "-0.03em"
  title:
    fontFamily: "Bricolage Grotesque, Inter, system-ui, sans-serif"
    fontSize: "clamp(1.4rem, 2.4vw, 1.85rem)"
    fontWeight: 700
    lineHeight: 1.25
    letterSpacing: "-0.02em"
  lede:
    fontFamily: "Inter, system-ui, sans-serif"
    fontSize: "clamp(1.05rem, 1.6vw, 1.2rem)"
    fontWeight: 400
    lineHeight: 1.625
  body-lg:
    fontFamily: "Inter, system-ui, sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.625
  body:
    fontFamily: "Inter, system-ui, sans-serif"
    fontSize: "14px"
    fontWeight: 400
    lineHeight: 1.5
  listing-title:
    fontFamily: "Inter, system-ui, sans-serif"
    fontSize: "16px"
    fontWeight: 600
    lineHeight: "22px"
  label:
    fontFamily: "Inter, system-ui, sans-serif"
    fontSize: "10px"
    fontWeight: 600
    lineHeight: 1.4
    letterSpacing: "0.05em"
rounded:
  tag: "8px"
  button: "12px"
  card: "16px"
  sheet: "24px"
  pill: "999px"
spacing:
  xs: "4px"
  sm: "8px"
  md: "12px"
  lg: "16px"
  xl: "24px"
  xxl: "32px"
  xxxl: "48px"
  section: "clamp(4.5rem, 11vw, 8rem)"
components:
  button-primary:
    backgroundColor: "{colors.action}"
    textColor: "{colors.on-action}"
    typography: "{typography.body-lg}"
    rounded: "{rounded.button}"
    padding: "16px 28px"
  button-secondary:
    backgroundColor: "transparent"
    textColor: "{colors.text-primary}"
    typography: "{typography.body-lg}"
    rounded: "{rounded.button}"
    padding: "14px 24px"
  button-on-band:
    backgroundColor: "{colors.page}"
    textColor: "{colors.text-primary}"
    typography: "{typography.body-lg}"
    rounded: "{rounded.button}"
    padding: "16px 28px"
  button-rail:
    backgroundColor: "transparent"
    textColor: "{colors.text-primary}"
    rounded: "{rounded.pill}"
    size: "48px"
  chip-filter:
    backgroundColor: "transparent"
    textColor: "{colors.text-primary}"
    rounded: "{rounded.pill}"
    padding: "9px 15px"
  chip-filter-selected:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.on-accent}"
    rounded: "{rounded.pill}"
    padding: "9px 15px"
  demo-chip:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.text-secondary}"
    typography: "{typography.label}"
    rounded: "{rounded.tag}"
    padding: "4px 8px"
  chat-bubble:
    backgroundColor: "{colors.chat-outgoing}"
    textColor: "{colors.on-action}"
    rounded: "18px"
    padding: "10px 14px"
  pay-plate:
    backgroundColor: "{colors.card}"
    textColor: "{colors.text-primary}"
    rounded: "{rounded.button}"
    height: "44px"
    padding: "0 16px"
  close-band:
    backgroundColor: "{colors.action}"
    textColor: "{colors.on-action}"
    rounded: "{rounded.sheet}"
---

# Design System: Help24

## Overview

**Creative North Star: "The App, at Poster Scale"**

The website is the Help24 Android app blown up to the size of a page. It uses the app's own world: a warm paper page, white cards, one ink action per view, and amber kept for selection and emphasis. Real app pieces (the Discover listing row, filter pills, the outgoing chat bubble, the Post button, the bottom navigation) are rebuilt in code at the app's logical sizes and set beside display type cut like a painted duka signboard. A visitor should never be able to tell where the app stops and the website starts.

Hierarchy comes from type scale and whitespace, not from boxes. Sections change shape instead of repeating one (split hero, sideways rail, full-bleed photograph, oversized words, split flow, two-column index, full-width map, ink band), and the page changes key with a tinted band only where the subject changes, from people to money. Density is low between sections and app-accurate inside the rebuilt UI.

Honesty is a visual rule here, not only a copy rule: everything sample sits beside a visible Demo chip, photographs are labelled empty slots until real ones exist, and payment rails are plain name plates until official artwork exists. Nothing on the page implies live supply.

This system is established by the homepage (`app/page.tsx` and `components/landing/`). Other routes, and the shared components in `components/ds` and `components/site`, predate it and have not been ported yet; treat them as the older layer, not as evidence of this system.

**Key Characteristics:**
- Light is the default theme; dark is the same token names resolved to the app's dark values.
- One loud thing per view: the ink action fill, which inverts to near-white in dark.
- Amber marks selection, progress and one emphasised word; it never fills a button.
- Two faces: Bricolage Grotesque (opsz axis, 700 to 800) for headings, Inter for everything else.
- Flat surfaces separated by whitespace; soft warm shadows only on the action, the phone and the chat bubble.
- Three authored motion moments, transform only, all of them complete and visible without script.

## Colors

The app's own palette, generated from `mobile-app/lib/theme/tokens.dart` into `lib/design-tokens.generated.json` and mapped onto website names in `lib/tokens.ts`, the only file allowed to hold a hex value. Values above are the light theme; dark is a diff of the same names.

### Primary
- **Brand Ink** (action): the fill of the one primary action per view (Get Help, the Post button) and of the closing band. In dark it becomes near-white (#F2F4F6) with dark text on it (#0E1114), so it stays the loudest thing on either ground.
- **Ink On Action** (on-action): text and icons on the action fill.

### Secondary
- **Signboard Amber** (accent): selection and progress as a fill: the selected filter pill, the active tab indicator, the escrow line and its lit stations, the city pins on the map, and text selection (at 38%). Identical in both themes.
- **Ink On Amber** (on-accent): text on an amber fill (8.4:1).
- **Amber Text** (primary): amber when it has to be read as letters on the light page, such as "Protected." in the pledge and link-underline hovers. In dark it resolves to Signboard Amber itself (#E8A33D). Also the focus ring colour (as its alias `primary-bright`).

### Tertiary
- **Held-Money Green** (success, also `money`): the released amount and the "Offering" label on listing rows. Dark: #3DD68C.
- **Needs-Help Blue** (info): the "Needs help" label on listing rows. Dark: #7FB0FF.
- **Urgent Red** (error): the Urgent chip in the rebuilt Discover header, at 10% behind its own text. Dark: #FF6B60.
- **Chat Amber-Brown** (chat-outgoing): the customer's outgoing chat bubble, white text at 6.45:1. Same value in both themes, as in the app.

### Neutral
- **Warm Paper** (page): the page ground. Dark: #0E1114.
- **Sunken Paper** (surface): the quieter band: the escrow section, empty photo slots, the Demo chip, the map's land fill. Dark: #15191D.
- **Card White** (card): rebuilt app surfaces, payment plates, hover plates on the service index. Dark: #1B2024.
- **Hairline** (border): the rule between Discover rows, and the outlines of inputs, unselected pills and plates. Dark: #2A3035.
- **Seen Border** (border-strong): boundaries meant to be seen (3:1): the secondary button outline, rail buttons, link underlines at rest, the map coastline. Dark: #6E767E.
- **Ink Text** (text-primary), **Slate Text** (text-secondary), **Quiet Text** (text-tertiary): headings, body, and metadata. Dark: #F2F4F6, #A8B0B8, #868E96.

### Named Rules
**The Ink Action Rule.** The primary action is the action fill, never amber. One per view; a second path is a text link or an outlined button.

**The Amber Is Selection Rule.** Amber as a fill means "selected", "this far" or "here". Amber as words uses Amber Text, and only for one emphasised word per section.

**The One Hex File Rule.** No component writes a hex. Read a Tailwind token class or `var(--token)`; for an absolute that must not follow the theme (brand-ink phone hardware, white on a photograph), read `LIGHT`, `DARK`, `CHAT` or `white` from `lib/tokens.ts`.

## Typography

**Display Font:** Bricolage Grotesque (variable, `opsz` axis only, latin), falling back to Inter
**Body Font:** Inter (400, 500, 600, 700), falling back to system-ui

**Character:** Bricolage at its large optical size is heavy and slightly condensed, a hand-painted shop signboard; Inter is the app's own UI face, so every sentence and every rebuilt app element reads exactly as it does on the phone.

### Hierarchy
- **Display poster** (800, clamp 3.6 to 11.5rem, 0.86): the three pledge words only, one per line, page width.
- **Display** (700, clamp 2.9 to 5.9rem, 0.94): the hero headline, and the close band at a slightly smaller clamp (2.6 to 5.25rem).
- **Headline** (700, clamp 2.25 to 4rem, 0.98): section headings. Larger clamps for the full-bleed and escrow headings (up to 4.75rem and 4.25rem).
- **Title** (700, clamp 1.4 to 1.85rem): escrow stations, city names, service tiles (up to 2.4rem for photographed trades, 1.5rem for the index).
- **Lede** (400, clamp 1.05 to 1.2rem, 1.625): the paragraph directly under the hero and full-bleed headlines, max 30 to 36rem.
- **Body large** (400, 16px, 1.625): section paragraphs, max 28rem to 42rem; also links and button labels at 600.
- **Body** (400, 14px, 1.5): supporting lines, neighbourhood lists, Demo captions.
- **Listing title** (600, 16px/22px): inside rebuilt app UI, the app's own sizes (12.5px kind line, 13px place, 15px price with tabular figures).
- **Label** (600, 10px, 0.05em, uppercase): the Demo chip only.

### Named Rules
**The Two Faces Rule.** Bricolage sets headings and the names that act as headings (trades, cities, stations); Inter sets everything else, including every pixel of rebuilt app UI. All display headings track tight (-0.015em to -0.035em) and set leading under 1.

**The No Kicker Rule.** No eyebrow or kicker labels above headings. The only uppercase text on the page is the Demo chip, which is a label on content, not a heading device.

## Layout

A single centred container (72rem max, gutters 16px, 24px from 640px, 32px from 1024px) holds every section except the full-bleed photograph and the sideways rail, which bleeds to the viewport while its first card aligns to the container edge (`--rail-pad`). Vertical rhythm between sections is one fluid step (clamp 4.5rem to 8rem); within a section, heading-to-content gaps run 48 to 56px and paragraph gaps 16 to 28px.

Each section takes its own shape: a two-column hero (text, then the phone at its natural width), a horizontal snap rail of 21 to 22rem cards, an 88svh full-bleed photograph with text in its bottom-left, the pledge as word plus a 17rem side note, a split escrow section whose left column is sticky from 1024px, a two-column service list (four photographed, eight indexed), a map-plus-lists split weighted 1.35 to 1 because Kenya is portrait, and an inset ink band.

Breakpoints are Tailwind's (640px and 1024px do the work). The phone is drawn at the app's logical 412px and scaled whole with `zoom`: 0.7, 0.78 from 400px, 0.86 from 1024px, 0.94 from 1280px wide and 860px tall.

**The One Hairline Rule.** The only divider on the page is the hairline between Discover rows, as in the app. Sections are separated by whitespace and by a change of ground, never by rules.

## Elevation & Depth

Mostly flat. Depth comes from tonal grounds (paper, sunken band, white card) and from the dark of the ink band and the photograph. Shadows are reserved for objects that are physically "on top": the primary action, the phone, the floating Post button and the chat bubble. Light shadows are warm, low and layered (tinted with the ink's brown-black); in dark, depth comes from a lighter surface and the shadow nearly disappears.

### Shadow Vocabulary
- **Card** (light `0 1px 2px rgba(31,26,17,0.05), 0 8px 24px -14px rgba(31,26,17,0.18)`): the hero primary button at rest, the chat bubble.
- **Lift** (light `0 2px 6px rgba(31,26,17,0.07), 0 20px 44px -18px rgba(31,26,17,0.24)`): the phone, the Post button, the primary button on hover.

### Named Rules
**The Objects-Only Shadow Rule.** A shadow means "you can pick this up". Sections, tiles, plates and lists never carry one.

## Shapes

The app's five radius rungs and nothing between them: 8px for tags and the Demo chip, 12px for buttons, plates, inputs and hover plates, 16px for photographs and tiles, 24px for the closing band, and full capsules for pills, rail buttons and progress tracks. Two device-accurate exceptions belong to their components: the phone (54px frame, 44px screen) and the chat bubble (18px with a 6px tail corner). Photographs are 4:5 portrait in the rail and the service tiles. The map is drawn from real boundary data with a 1.5px non-scaling coastline.

## Components

### Buttons
- **Shape:** gently rounded (12px).
- **Primary:** action fill with on-action text, 16px semibold, 16px by 28px, a trailing arrow that nudges 2px on hover. Hover lifts 2px and swaps the card shadow for lift (300ms, expo ease).
- **Secondary:** transparent with a Seen Border outline, text-primary; hover darkens the outline to text-primary and fills with card.
- **Text link action:** 16px semibold text-primary, underlined in Seen Border at 6px offset; hover turns the underline amber. This is the second path beside a primary (Earn with Help24, How a post becomes a job).
- **On the ink band:** page fill with text-primary, the one thing on the band that is not the band. On a photograph: white fill with brand ink text.
- **Rail buttons:** 48px circles, Seen Border outline, disabled at 35% at either end rather than wrapping.

### Chips
- **Filter pills:** capsules, 15px medium. Unselected: hairline outline on the ground. Selected: amber fill, ink text.
- **Demo chip:** sunken fill, hairline outline, 8px corners, a 6px quiet dot, the word "Demo" in the label style. Sits beside every sample (the phone caption, the rail intro, the escrow sample line).

### Cards / Containers
- **Corner Style:** 16px for photographs and tiles, 24px for the close band.
- **Background:** card white for app surfaces and plates; sunken for the escrow band and empty photo slots.
- **Shadow Strategy:** none; see Elevation.
- **Border:** a 1px hairline ring only on payment plates.
- **Internal Padding:** app-accurate inside rebuilt UI (20px screen gutter, 18px row padding); generous outside it.

### Inputs / Fields
- **Style:** only inside the rebuilt Discover screen: a 50px card field with a hairline border, 12px corners, quiet placeholder text.
- **Focus:** site-wide, a 2px Amber Text outline at 3px offset; inline text links get a 4px corner on the ring.

### Navigation
- **Rebuilt app tab bar:** card ground, 78px, four tabs at 12.5px; the active tab is semibold text-primary with a 3px by 18px amber capsule under it. The site header and footer predate this build.

### Discover Listing Row (signature)
The app's Discover row: a 12.5px kind line ("Needs help" in info blue, "Offering" in green) beside the quiet category, a 16px semibold title clamped to two lines, a 13px place line with a pin, and a 15px tabular price. A hairline under each row in a feed; none when a row stands alone under a photograph.

### Phone
An Android frame in brand ink in both themes (hardware, not UI), 11px bezel, punch-hole camera, a 390 by 844 screen in the page ground. Scaled whole by `zoom`, so every measure inside it is the app's own number.

### Escrow Flow (signature)
Four stations on a 2px hairline track that fills with amber as the section scrolls through the middle of the screen, and empties when scrolled back. A station lights from a Seen Border outline with a dot to an amber disc with an ink tick; its title and figure move from Quiet Text to full colour (500ms). The final figure is Held-Money Green. The server renders every station lit, which is what reduced motion and no-script visitors keep.

### Photo Slot
A photograph, or the exact-shape empty frame it will fill: sunken ground (or the dark card value under white text), a 14px camera mark and the brief in quiet 12px type. Filled by dropping `public/photos/<id>.jpg` and redeploying; specs live in `lib/photos.ts`.

### Payment Name Plate
A 44px card plate with a hairline ring holding the rail's name (M-Pesa, Airtel Money) in 16px semibold Inter. It shows official artwork only when the file exists at `public/brand/payments/<id>.svg` or `.png`. Never a hand-drawn imitation of a brand mark.

### Chat Bubble
The outgoing message: Chat Amber-Brown, white 15px text, 18px corners with a 6px tail corner, card shadow, max 18rem. Laid over the bottom-right of a photograph in the rail.

## Do's and Don'ts

### Do:
- **Do** give each view exactly one action-fill button; make the second path a text link or outlined button.
- **Do** use amber as a fill only for selection, progress and location (pills, tab indicator, escrow line, pins), and Amber Text for at most one emphasised word.
- **Do** rebuild app UI at the app's logical sizes in Inter and scale it as one object, rather than redrawing it at web sizes.
- **Do** put a Demo chip beside every sample post, message, name or amount.
- **Do** separate sections with whitespace (the section step, clamp 4.5rem to 8rem) and a change of ground, and give each section its own shape.
- **Do** keep motion to transform: the phone's entrance (40px rise, 1100ms, expo ease, 120ms delay), the pledge words' rise (0.22em, 1100ms, 90ms stagger) and the scroll-driven escrow flow.
- **Do** render every state complete on the server and keep that version under reduced motion.
- **Do** read every colour from a token; hex lives only in `lib/tokens.ts`.

### Don't:
- **Don't** fill a button with amber.
- **Don't** draw divider lines between sections, list items or columns; the hairline between Discover rows is the only one.
- **Don't** put kicker or eyebrow labels above headings.
- **Don't** start anything at opacity 0 or hide content until script runs.
- **Don't** use an em dash or a middle dot in visible copy (`tests/clean-copy.test.ts`).
- **Don't** show stock photography, screenshots with real members, or invented counts, ratings or timestamps.
- **Don't** draw a payment brand's logo; use the name plate until official artwork is supplied.
- **Don't** add decorative grids, boxes or gradient atmospheres behind content; the only gradient is the functional scrim under text on a photograph.
