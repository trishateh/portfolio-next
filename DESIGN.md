# Design guide

The site is one long picture. A single red cord starts as a pulse, turns into a price chart, and runs through every job until it writes "hi" and plugs into the logo. Each section is a painted wall with one object hanging on it.

## Colour

All colours are CSS variables in `src/app/globals.css`, with a light and a dark value. Tailwind's colour names point at the same variables, so nothing needs `dark:`.

| Variable | Light | Dark | Use |
| --- | --- | --- | --- |
| `--bg` | `#f0eeef` | `#020004` | Page |
| `--hero` | `#f5f5f5` | `#000000` | Hero, facts, form fields |
| `--ink` | `#0d0c10` | `#f5f3fa` | Text |
| `--muted` | `#5b5864` | `#aaa6b6` | Secondary text |
| `--accent` | `#ff3d14` | `#ff3d14` | Buttons and the cord. Text on it is always `--on-accent` |
| `--wall-soft` | `#e7e0e9` | `#05010d` | Wall |
| `--wall-lilac` | `#bca6ee` | `#2b125d` | Wall |
| `--wall-black` | `#020003` | same | Wall, with light text in both themes |
| `--wall-red` | `#280100` | same | Wall, with light text in both themes |

Red belongs to the cord and to the main button in each section. Nothing else gets it.

## Themes

System is the default. `theme-script.ts` runs before first paint and sets `data-mode` (what was picked) and `data-theme` (what that works out to) on `<html>`. With scripts off, `prefers-color-scheme` decides. The two dark blocks in `globals.css` have to stay the same.

## Type

Host Grotesk, self-hosted, in 400, 500 and 600. Headings are regular weight, large and tightly tracked. No all-caps labels and no second typeface.

## Layout

- One section, one screen. From 1024px (64em) each section on the home page is as tall as the window, so it can be read without scrolling. That height is `--fold` in `home.module.css`.
- The artwork there is 1440 by 640 and scales with the page through `--u` (one pixel of the 1440px layout). That's the shape of a laptop window with the browser's bars showing. In taller windows the wall and cord carry on above and below it, up to 900.
- The opening picture is the full height of the screen too. Its line comes in under the text and above the facts, then climbs on the right, so the left 40% has to stay low.
- The text sits in a column next to the object, never on top of it. Before adding a sentence, check the section still fits at 1280 by 585.
- Below 1024px, text goes above the artwork, which scales through `--m` (one pixel of the 390px layout).
- Breakpoints are in `em`, so someone with a larger browser font gets the roomier layout. `Picture` needs the same number as the CSS.
- Font sizes mix those with `rem` minimums, so text stays readable and browser zoom works.

## Artwork

- Files are in `public/images/story`. `-wide` is the desktop composition and `-sm` is the phone one. They're drawn separately, not cropped.
- Sizes and alt text are in `src/lib/art.ts`. `foot` is the strip along the bottom that text stays out of, usually because the cord runs there. If text needs more room, the section grows and the cord stretches.
- The top and bottom edges of each picture fade into a flat wall, so its background has to match the wall colour.
- On desktop the cord crosses those edges 40px in from the left or the right. Each section says which with `cordLeft` or `cordRight` (in) and `outLeft` or `outRight` (out), and the next section has to pick it up on the same side.
- `cord-*` are short pieces of straight cord, stretched to any height: `-lg` for desktop, `-sm` for phones.
- Screens inside the artwork and on project pages are real, apart from TrueKredit OS. Those are redrawn with a made-up borrower, because the code and the client list are private. Crop screenshots to the part the text is about, and leave out placeholder text, test balances and figures that will be out of date in a month.

## Motion

The hero draws itself in once, the alarm light on the monitor flashes as you scroll past it, and the coin and its train roll into the ride and park. Nothing else moves by itself. All three stop under `prefers-reduced-motion`. Don't use `clip-path` to reveal an image: the browser won't load it until it's uncovered.

## The ride

The game before the contact section. The coin waits at the top of the line; **Ride** lets it go for 45 seconds, and every block it picks up joins the chain. There is nothing to lose.

- `ride-engine.ts` holds the line and the physics, `ride-view.ts` draws, and `Ride.tsx` looks after the buttons, keys and touch. They and the pictures in `public/images/ride` load when the section is close.
- Until it starts, only the train is drawn, on top of `ride-wide.webp` or `ride-sm.webp`. The first points of each layout in `ride-engine.ts` trace those pictures. Change one and the other has to follow.
- `game` in `src/content/home.ts` switches it. `"tetris"` removes the section and the coin on the first screen, and puts Tetris back in the footer.

## Words

The home page tells a story, in first person, short sentences and plain words. Read it as a hiring manager would: warm and specific, never flippant.

- Say what was built and what it was for. Use the industry's own terms where there is one, like GameFi.
- Development experience comes first: years building, products shipped, then the projects. Medicine gets the headline, one line and the small stethoscope in the opening section, the ward alarms in Yei Sentinel and the health factor heading in Yei Finance. None anywhere else.
- The story runs in order: early projects, Arcaden, Lavarage, the talk, freelance and side projects, then Yei. Freelance and side projects carry no dates.
- Only use numbers that are on the CV or the previous site, or that can be checked in the product.
- Products are in the present tense, work I did is in the past tense.
- A light touch is fine. No jokes about the work, the users or myself.
- If a line adds nothing, leave it out.
