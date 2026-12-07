# spec_components.md

Source of Truth generated from executable code only.

## Route Tree

`app/layout.tsx`

- Loads `Oswald` and `Roboto_Mono` with `next/font/google`.
- Defines metadata for Ukrainian SEO/OpenGraph.
- Renders:
  - `<IntroProvider>`
    - `<Header />`
    - `<SmoothScrollProvider>`
      - `{children}`

`app/page.tsx`

- Single landing route.
- Renders in this order:
  - `Hero`
  - `MarqueeTicker`
  - `About`
  - `RecruitmentPath`
  - `MarqueeTicker`
  - `Vacancies`
  - `SmartWar`
  - `MythsAndReality`
  - `FAQ`
  - `RecruitingForm`
  - `Footer` outside `<main>`

## Providers

`components/providers/IntroContext.tsx`

- Client context with `isIntro` and `finishIntro`.
- Initial state is `isIntro: true`.
- `Header` calls `finishIntro()` after `1500ms`.
- `Hero` delays text visibility until intro finishes.

`components/providers/SmoothScrollProvider.tsx`

- Client provider that initializes Lenis.
- Dynamically imports `gsap` and `gsap/ScrollTrigger` inside `useEffect`.
- Bridges Lenis scroll events to `ScrollTrigger.update()`.
- Uses `gsap.ticker` to drive `lenis.raf`.
- Destroys Lenis and kills ScrollTriggers on cleanup.

## Header

`components/Header.tsx`

- Fixed top navigation with cinematic splash intro.
- Uses Framer Motion `LayoutGroup`, `AnimatePresence`, shared `layoutId` values for logo/title transition from centered splash into the header.
- Tracks scroll with a passive listener throttled by `requestAnimationFrame`; changes background/border after `window.scrollY > 40`.
- Desktop nav anchors: About, Vacancies, Smart War, FAQ.
- Desktop CTA scrolls to `#recruiting-form`.
- Mobile nav is a full-screen animated panel with lucide icons and a bottom CTA.

## Hero

`components/Hero.tsx`

- Full viewport `100svh` section with `/videos/bg-main.webm`.
- Framer Motion animates headline lines from left/right/top and CTA from bottom after intro.
- CTA scrolls to `#recruiting-form`.
- Dynamically imports `gsap` and `ScrollTrigger` in `useEffect`.
- Scroll animation:
  - Hero content scales to `0.88` and fades out.
  - Background video scales to `1.08`.
  - Both use `scrub: true`.

## Marquee Components

`components/MarqueeTicker.tsx`

- Orange text ticker between sections.
- Duplicates text in two spans and relies on `.marquee-track` keyframes.
- Marked `aria-hidden`.

`components/InfiniteMarquee.tsx`

- Used at the end of `About`.
- Desktop: infinite image marquee with duplicated image set and pause on hover.
- Mobile: touch slider with arrows, dot pagination and counter.
- Uses `next/image` for gallery assets.

## About

`components/About.tsx`

- Two-column section: copy/stats on the left, media grid on the right.
- Uses Framer Motion `useInView` for word-by-word and card reveal.
- Uses local `StaggerText` helper.
- Dynamically imports `gsap` and `ScrollTrigger` in `useEffect`.
- Desktop-only GSAP parallax is registered via `gsap.matchMedia('(min-width: 768px)')`.
- Includes `InfiniteMarquee`.

## Recruitment Path

`components/RecruitmentPath.tsx`

- White contrast section with five recruitment steps.
- Mobile/tablet: `MobileTimeline` uses Framer Motion `useScroll` and `useTransform` to grow the progress line.
- Desktop: two-column layout with sticky `DesktopImagePanel` and scrolling `DesktopStepItem` list.
- Active desktop step is determined with `IntersectionObserver`.
- Image transitions use Framer Motion cross-fade.

## Vacancies

`constants/vacancies.ts`

- Edit vacancy titles, descriptions, categories, image paths and alt text in this file. Category counts and form options are derived from the same list.
- Each vacancy can set a `status` and `requirements`. The default status is «ВІДКРИТО». Edit the shared «Що пропонуємо» entries in `VACANCY_BENEFITS`. The entries use the terms described in the site FAQ.
- Category icon names map to the Lucide imports in `components/VacancyCatalog.tsx`.

`components/Vacancies.tsx`

- The desktop grid starts at 1200 px and uses the shared vacancy data.

`components/VacancyCatalog.tsx` and `components/Vacancies.module.css`

- The carousel shows one card with a preview of the next on mobile and two cards per page from 768 px. Category filters reset the carousel to its first page.
- Expand the preview card to read the full description and requirements. The «Що пропонуємо» icons open a bottom sheet from the expanded card or the vacancy detail view.
- The detail view keeps the full description collapsed on entry. Its application button closes the dialog, selects the vacancy in the existing form and scrolls to the form.

### Vacancy images

The 11 WebP files are under `public/images/vacancies`. Category icons are Lucide’s Cross, FileText, Laptop, Truck, Wrench and Soup. The «Усі» filter uses LayoutGrid.

| WebP path | ImageGen scene prompt |
| --- | --- |
| `chaplaincy/chaplain.webp` | A middle-aged chaplain in a plain olive field jacket with a small simple wooden cross on a cord, listening thoughtfully to a seated adult seen softly out of focus at the left edge, in a simple quiet room. |
| `administration/clerk.webp` | An adult woman in a plain olive work shirt organizing manila folders at a modest office desk, laptop closed, paperwork turned away from the camera. |
| `it/it-specialist.webp` | An adult IT specialist wearing a dark olive overshirt at an ordinary office workstation, laptop and blurred monitors. Mid shot, engaged expression and a softly lit cheek. |
| `it/it-technician.webp` | An adult IT technician in a charcoal and olive work jacket inspecting the components of a desktop PC on a static-safe workbench, with shelves softly out of focus. |
| `transport/driver.webp` | An adult driver in a plain olive work jacket and cap, near the cab of an unmarked dark utility van parked inside a garage. His hands rest naturally at the door. |
| `transport/driver-electrician.webp` | An adult automotive electrician in a dark olive work jacket checking the wiring of an ordinary utility vehicle with its hood open, in a simple service garage. |
| `transport/fuel-driver.webp` | An adult driver in dark khaki workwear and gloves standing by the cab of an ordinary unmarked commercial tanker truck parked at a vehicle depot. |
| `transport/senior-fuel-driver.webp` | An adult fleet driver in an olive work jacket holding a clipboard turned away from camera beside a parked commercial tanker truck in a depot, the cab visible behind them. |
| `maintenance/mechanic.webp` | An adult mechanic in dark olive workwear maintaining a passenger vehicle at a garage service bay, working naturally at the side of the raised hood. |
| `maintenance/workshop-supervisor.webp` | An adult workshop supervisor in charcoal workwear checking an ordinary automotive workbench with organized tools, other bays softly visible behind them. |
| `services/cook.webp` | An adult kitchen cook in a dark olive apron working on food prep at the counter of a professional canteen kitchen, stainless-steel cookware visible nearby. |

Each scene used this shared prompt in the built-in ImageGen tool.

> Create one landscape 4:3 photorealistic editorial workplace photo. Muted black, olive and graphite, realistic skin, soft directional natural light, cinematic low-key shadows with a readable face. Compose the person in the center-right of the upper 75% so it can be cropped to a website card. Mid shot. Fictional people, everyday noncombat workplace. No weapons, military insignia, posed heroics, visible logos, readable writing, map, watermark, collage or UI.

## Smart War

`components/SmartWar.tsx`

- Four-card grid describing modern warfare directions.
- Each card can render an autoplay muted looping video.
- Uses Framer Motion variants and `useInView` for staggered section/card reveal.
- Responsive grid is controlled by `.smart-war-grid` CSS media queries.

## Myths And Reality

`components/MythsAndReality.tsx`

- Four cards pairing a myth with a reality statement.
- Uses Framer Motion section, heading and per-card entrance animations.
- Desktop reality text is static.
- Mobile uses `matchMedia('(max-width: 767px)')` and a custom setInterval typewriter hook.
- Typewriter cursor style is defined globally as `.typewriter-cursor`.

## FAQ

`components/FAQ.tsx`

- 14 FAQ items.
- Shows first 5 by default.
- “Show all” reveals remaining items with `AnimatePresence`.
- One open accordion item is tracked by `openId`.
- Uses accessible `aria-expanded`, `aria-controls`, `role="region"`.

## Recruiting Form

`components/RecruitingForm.tsx`

- Uses `react-hook-form`, `zod`, `@hookform/resolvers/zod`.
- Fields:
  - `fullName`: at least two words.
  - `phone`: `+380` plus 9 digits.
  - `age`: integer 18-60.
  - `position`: selected vacancy.
  - `hasExperience`: yes/no.
- Stores draft in `localStorage` under `93optb_form_draft`.
- Custom inline `CinematicSelect` consumes `VACANCY_CATEGORIES`.
- Custom inline radio group handles military experience.
- Submit state uses loading/success UI with lucide icons.
- On success, clears localStorage and replaces form with success screen.

`app/actions/submitToSheets.ts`

- Server Action.
- Uses `googleapis`.
- Requires `GOOGLE_SHEET_ID`, `GOOGLE_CLIENT_EMAIL`, `GOOGLE_PRIVATE_KEY`.
- Appends a row to `Sheet1!A1`.
- Formats timestamp in `Europe/Kyiv`.

## Footer

`components/Footer.tsx`

- Dark footer with logo, email, recruiting phone, hotline phone, social icons and copyright.
- Social links currently prevent default and show `alert('Сервіс в розробці')`.
- Year is computed with `new Date().getFullYear()`.

## UI Primitives

`components/ui/*`

- Base UI/shadcn-style primitives exist for `Button`, `Input`, `Select`, `RadioGroup`, `Label`.
- `Button` is actively used in `Hero` and `Vacancies`.
- `RecruitingForm` currently implements custom inline controls instead of importing `Input`, `Select`, `RadioGroup`, or `Label`.
- `lib/utils.ts` exports `cn()` using `clsx` and `tailwind-merge`.

## Lazy Loading

No component currently uses `next/dynamic`.

Current lazy/client-only loading is implemented with dynamic `import()`:

- `components/providers/SmoothScrollProvider.tsx`: imports `gsap` and `gsap/ScrollTrigger`.
- `components/Hero.tsx`: imports `gsap` and `gsap/ScrollTrigger`.
- `components/About.tsx`: imports `gsap` and `gsap/ScrollTrigger`.

This keeps GSAP out of server execution and delays the animation library until client effects run.
