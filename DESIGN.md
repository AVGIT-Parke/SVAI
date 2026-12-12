# SVAI Design Rules (DESIGN.md)

Version 1, 2026-12-07. Source: William's "Navy and Gold" design (SVAI-3B, v7) plus the
Register button fix (v8, SVAI-7 T10). Every page of the SVAI site follows these rules.
If a page needs something new, add it here first, then build it.

The reference file is `SVAI-7 T10 Navy and Gold v8 (Register button lined up).html`
(SVAI-7 Working files). When this text and that file disagree, the file wins until this
document is corrected.

---

## 1. The feeling

- **Voice:** formal, proud, calm. Short sentences. No hype.
- **Idea:** a night sky over two countries. Saffron light and green light flow slowly and
  meet in gold.
- **Laptop only** for now (no phone layouts). Design size is **1366 x 650** (a 1366 x 768
  laptop with the browser bars taking the rest). Also check 1280 and 1024 wide.
- **Light pages.** Indian school Wi-Fi is weak. Target under about 150 KB per page before
  pictures, no big photos, no video, no font libraries beyond the one menu font.
- **No Ashoka chakra** anywhere (flag rules). The logo is the final Veena-Flag logo only.

## 2. Colors

| Name | Value | Used for |
|---|---|---|
| Navy | `#081030` | page background, menu panel, chosen menu tab |
| Navy 2 | `#0d1742` | cards, raised areas |
| Gold | `#d4af37` | rims, outlines, tick marks, gold buttons |
| Light gold | `#f3d77a` | highlighted words, chosen menu text, small headings |
| Saffron | `#f2a23c` | left third of the tricolor strip, saffron light lines |
| Green | `#2fae4f` | right third of the tricolor strip, green light lines, "open" dots |
| Ivory | `#f6f0e2` | main text |
| Soft | `#b9bdd3` | second-level text, intros |
| Error | `#ffb4a0` | form messages only |

- The background is navy with a faint blue glow in the upper right.
- The **tricolor strip** (saffron, white, green in equal thirds) appears only as a thin
  accent: under gold buttons, on top of form cards, on the certificate. Never as a big block.

## 3. Type

| Where | Font | Size |
|---|---|---|
| Left menu and the top-right links | **Cinzel** 600 (embedded, about 15 KB) | 15 px, letter spacing 0.03em |
| Headings (h1, h2, h3) | Georgia (built into Windows, no download) | h1 44 to 68 px, h2 38 to 52 px, h3 22 to 26 px |
| Body text | the computer's own sans (Segoe UI on Windows) | 17 px, line height 1.6 |
| Hindi | Nirmala UI / Noto Sans Devanagari / Mangal | 0.78 of the English size, grey, under or beside the English |

- One word of a heading may be in light gold (`<em>`), e.g. "Register your **school**".
- The home headline's second line uses the saffron to gold to green gradient.

## 4. Page layout

- **Left menu panel**, fixed, 250 px wide (220 px under 1180 px wide).
  - Top: round Veena badge at 75% of the panel width, then the Stars-and-Stripes banner at
    90% width.
  - Menu items, no numbers: Home, How it works, For schools, Certificates, Testing,
    Register your school.
  - Panel is the same navy as the page. The 3D look is only in the last 24 px at the right
    edge: a bevel with fine vertical lines, then a 2 px gold rim with a soft gold glow onto
    the page, then a cast shadow.
  - **Chosen item** turns into a tab of page navy that breaks through the gold rim, with a
    thin gold outline and light gold text. Hover: text turns white and slides right 10 px.
- **Top right, free floating** (no top bar): About, Contact, Student Vision 2027 (light
  gold), then the gold **Log in** button. All Cinzel, top-aligned with Log in.
- **Main space:** one full screen per menu item. Never scroll a public screen at
  1366 x 650; if it does not fit, cut words or shrink spacing.
- Content block max width 1180 px, centered top to bottom.
- **Next button:** each public screen ends with an outline "next" button in the lower left
  that leads to the following screen (e.g. "It's time to register").
- **Lining up with the menu (v8 rule):** a screen's main action button may be lined up with
  its own menu item, centre to centre. Register your school does this: "Start registration"
  sits level with "Register your school" in the menu at every screen size. The page measures
  both and moves the button down; it never pushes the button below the screen.

## 5. Buttons

- **Gold** (main action): gold gradient, navy bold 17 px text, 52 px tall, 5 px corners,
  tricolor strip 4 px along the bottom, a light shine that sweeps across on hover, arrow that
  nudges right on hover, lifts 2 px on hover, presses in on click.
- **Outline** (next, back): navy see-through fill, 1 px gold outline, ivory text.
- **Small**: 40 px tall, 15 px text (used for Log in and the HOME button on forms).
- Every click gives a short saffron flash ring.

## 6. Motion

- **Screen change** (every menu click): the new screen slides out from under the left menu,
  starting at **one-third size and 40% see-through**, growing to full size in **2.75 s with
  no slow-down at the end**, then fades to full strength in **0.5 s** (3.25 s total).
- **Moving lines background:** a canvas behind everything. Lines are **sparse, evenly
  spread (never bright bundles), faint and very slow** ("you know they're there, but almost
  don't notice"). Saffron lines drift from the upper right, green from the lower left, both
  fading into gold. About 30 frames a second, stops when the tab is hidden.
- **Splash SV-000** (about 5.7 s, no sound): blue screen and lines, the Veena badge grows in
  the centre, the menu slides in and the badge flies to its place, the banner rises and
  follows, then Home zooms in. **Plays once per visit** (first page only). A Skip button and
  the Esc key end it. Anything that comes back to the site lands on **Home**, never the
  splash.
- If the computer asks for reduced motion, all movement is switched off and pages simply
  appear.

## 7. Forms (pattern from SV-01 Register your school)

- The home menu does not apply on a form page. The left panel shows **"How to fill in this
  page"** (numbered steps) instead.
- A gold **HOME** button sits top left of the main space (same style as Log in). No Back
  button.
- Form sits in a card: navy 2 gradient, thin gold outline, tricolor strip on top.
- Two columns of fields. Labels 13.5 px bold, with the Hindi small beside the label.
- Inputs 38 px tall, dark fill, gold glow when focused. PINs = 6 single-digit boxes.
- Password has a Show / Hide button and needs at least 10 characters.
- Errors appear in one line beside the Send button, in plain words.

## 8. Logo and pictures

- Master: `Final Veena-Flag Site Logo-C.png` (SVAI-4 Working files). Never edit the master;
  make small web copies (webp, about 8 to 16 KB each).
- The certificate shown on Home is a light HTML drawing, not a photo.

## 9. Building rules for the real site (Next.js)

- Colors, fonts and sizes above become one shared style file; pages never type their own
  color codes.
- Shared parts are built once: left menu, top-right links, buttons, form card, next button,
  moving lines, splash.
- Pages are built in the order of the Spec Sheet Overview, starting with SV-000, SV-00,
  SV-01. Each page: preview link + picture, William's changes, his "approved".
- Made-up sample data first; real database and log ins later.

## Breadcrumbs (all areas, added 2026-12-11 at William's request)
One quiet line at the top left of the main space showing where the user is, e.g. `Home › Certificates` or `Dashboard › Students`. Every step except the last is a link back up the tree. Component: `components/Crumbs.tsx` (`<Crumbs items={[...]} />`, class `.crumbs`, 13 px, soft grey at about 60%, gold on hover, hidden in print and during the splash).
- Public pages start at **Home** (`publicTrail()` in the same file, used by SiteShell). Sits right of the gold Home button where a page has one.
- Private areas start at **that role's dashboard** (Principal: Dashboard › ..., Teacher, Student, SVAI the same) and never link out to public pages or to Log in. Logging out stays a separate button.
- No trail on: the splash, Home itself, Log in and Forgot password, and the student test screens (Safe Exam Browser).
- SV-01 registration shows `Home › Register your school › Step One: Your PIN` (then Step Two, Step Three, Registered), following the form (William 12-11).
- A page one level down shows two steps; screens inside a page (lettered a/b/c) may add a third step (e.g. Student Vision 2027 › For Teachers).
