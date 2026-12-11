# AGENTS.md: accountant website template (Next.js)

Website for a small accountancy practice that does bookkeeping, tax returns and payroll. Next.js 16 App Router project, TypeScript, static export (`npm run build` writes `out/`). The page is `app/page.tsx`; each section is a component in `components/sections/`; the CSS is in `styles/`, imported by `app/globals.css` in a fixed order (the order is the cascade: keep it). Run `npm run build` after every change: it type-checks and must pass. The pure HTML and CSS version of the template is a separate project: edit one of the two, not both.

## Keep
- Every `id`, `className`, `data-8b-section`, `data-8b-motion`, `data-8b-items`, `data-8b-fixed`, `data-8b-split` and `data-8b-enter`: the CSS and the motion kit read them. Items ordered by `--i` follow their group; counts the CSS fixes are listed under Known limits (`data-8b-fixed` marks such a group).
- The motion switch in `app/layout.tsx` (sets `data-8b-live` on `<html>` before the first paint; `suppressHydrationWarning` on `<html>` is there for it) and `components/Motion.tsx` (starts `lib/motion/kit.js` and `lib/motion/scenes.js` once, after hydration).
- The motion kit edits the DOM: `is-in` classes on revealed elements, letter spans in `data-8b-split` text, `--i`/`--n` on `data-8b-items` children. Do not move such elements into components whose state changes their text or className.
- Selectors the scene scripts use:
  - `opening-cover`: `.op-stage` `.op-cover` `.op-year` `.op-tile`
  - `month-walk`: `.mo-sheet` `.mo-part` `.mo-note` `.mo-key` `.mo-bar__fill`
  - `services-clarity`: `.sv-slabs` `.sv-slab`
  - `year-filed`: `.yr-view` `.yr-track` `.yr-chip` `.yr-chip__fill`
  - `fees-rise`: `.fe-plan` `.fe-fill`
  - `footer-close`: `.ft-year`
- Interactive parts in React: the phone menu and the hiding nav bar (`components/sections/Nav.tsx`, ids `nav` and `menu`), `components/ui/IdleStage.tsx` (class `op-stage`, `is-idle` while off screen), `components/ui/ContactForm.tsx` (`.ct-form`, `.ct-status`).
- `style={{ '--len': 'N' }}` = characters in that display line, spaces included: `Tallyhouse` is 10.
- The bar chart in the sample report (`components/sections/Month.tsx`, the `BARS` list) and the fee blocks (`components/sections/Fees.tsx`, the `height()` calls and each `<data value>`) read their numbers from the figures: when you change a price or balance, change its value too and the heights follow.
- The colour tint and the dot screen on the photos are CSS over ordinary photos, so a new photo takes the slab colours on its own; the three slab colours are `--color-3`, `--color-4` and `--color-5` in `styles/tokens.css`.
- Colours and fonts are variables in `styles/tokens.css`: `--color-1` #ffffff (page background), `--color-2` #0b0b0b (text, cover, tax year, footer), `--color-3` #fe7141 (orange slab, highlights, buttons), `--color-4` #cdabfe (lavender report section, slab), `--color-5` #d1ddd3 (sage questions section, slab), `--color-6` #595959 (secondary text), `--color-7` #a8a8a8 (muted text on black); body text needs 4.5:1 contrast.
- With reduced motion the page must read in full.
- Keep `generator` in the metadata and the "Design: 8B" footer link unless the site owner asks to remove it.

## Replace
- `data-8b-placeholder` (og-image, favicon, phone, email, form) and the Open Graph image in `app/layout.tsx`: real value in, attribute out; no value, remove the row (no image: drop `og:image`, set `twitter:card` to `summary`).
- Book a free call buttons in the nav, the phone menu and the first screen: now `#contact`; owner's target: your booking page (Calendly, Cal.com) or keep them on the contact form.
- Start as a sole trader / Start as a company / Start with your team in `Fees.tsx`: now `#contact`; owner's target: your sign-up or onboarding URL for each plan.
- Start the switch in `Switch.tsx`: now `#contact`; owner's target: your onboarding form or booking page.
- The form in `components/ui/ContactForm.tsx` (fields `name`, `email`, `phone`, `need`, `message`) sends nothing: it checks the fields, shows the thank-you line and disables the button. To receive messages, post `new FormData(form)` to the owner's service inside `submit()` (Formspree: `https://formspree.io/f/<id>`), or delete the form.
- The name Tallyhouse (any letter case), the favicon `app/icon.svg`, title and description.
- Photos (19, Unsplash: opening 8, services 3, switching 1, client-stories 3, accountants 4): `src`, `width`/`height` to the ratio, `alt`, CREDITS.md.

## Ask the owner for
All demo text, never to be invented:
- Fees: Sole trader £45, Limited company £125, Company with staff £210 a month, prices exclude VAT, payroll £6 per employee a month, payroll for up to ten in the top plan (`Fees.tsx`, in the text and in each `<data value>` and `height()` call).
- Terms: fixed fee, never billed by the hour, extra work quoted first, one month's notice and no exit fee (opening, questions), callback "within one working day" with a fixed price (contact text and the form's thank-you line).
- Service promises and dates: the one-page report on the 10th of every month, reconciliation by the 8th, payroll approved on the 23rd and paid on the 25th, teams of one to forty, returns filed a week early, first page "usually within two weeks" after switching (`Opening`, `Month`, `Services`, `Switch`, `Year`, `Cases`, `People`).
- The sample report: Ferris & Daughter Bakery Ltd, September 2026, prepared by Hana Okafor on 10 October; money in £38,420, out £31,960, profit £6,460, up £1,180; cash £14,205 and twelve monthly balances from £7,350 to £15,760 (text and `BARS`); Corporation Tax £1,230, VAT £2,940, £4,170 to the tax pot by the 15th; VAT return 31 Oct, payroll for 6 on 25 Oct, quarterly chat 14 Nov 9:30 (`Month.tsx`).
- Tax rules and deadlines: the 24 dates of the April 2026 to March 2027 calendar (`Year.tsx`), Making Tax Digital quarterly updates for sole traders over £50,000 from April 2026 (`Faq`, `Services`, `Fees`). They follow UK rules as of 2026; check them against HMRC every year, and replace them entirely for another country.
- Software named: Xero, FreeAgent, QuickBooks (`Faq.tsx`).
- Client stories, names and quotes: Mo Adeyemi, The Cutting Room, Easton, barbershop with four chairs, client since 2021, payroll for three; Tom Ferris, Ferris & Daughter, Bedminster, bakery and two market stalls, £4,200 of unclaimed expenses, client since 2023, payroll for six; Priya Nair, Sol Coffee, Stokes Croft, café with nine staff, client since 2024 (`Cases.tsx`). Use only real clients with their permission.
- Team: Hana Okafor (founder), Daniel Price, Sofia Marin, Karim Haddad; "all four are chartered" (`People.tsx`) and "Chartered accountants for small businesses and sole traders" (`Footer.tsx`). "Chartered" is a regulated title: use it only if it is true.
- Place and hours: "3 Tally Wharf, Bristol BS1 0XX" (`Contact.tsx`, `Footer.tsx`), "Our office is on Tally Wharf by the harbour" (`Faq.tsx`), Bristol and "Bristol's small businesses" (title, meta description, `Opening.tsx`), Monday to Friday 8:30 to 17:30 (`Contact.tsx`), "© 2026 Tallyhouse Accountants Ltd, Bristol" (`Footer.tsx`).
- The tax-year label "26/27" (`Nav.tsx`, `Opening.tsx`, `Footer.tsx`) and the statement "one page on the 10th of every month" (`Opening.tsx`).

## Known limits
- With motion, the tax-year track is held in place (CSS sticky) for about three screens of scroll on desktop and about four on phones, the width the track overflows its box, so that each of the twelve months gets its moment; cut months or chips to shorten it. Without scroll-driven animation support or with reduced motion it is not held: the track scrolls sideways in its box with every chip filled.
- The statement under the first screen times its colour highlights for exactly three marked phrases (one `:nth-of-type` rule each in `styles/scenes/opening-cover.css`); a fourth highlight needs its own animation-range rule.
- The twelve report bars and the first screen's eight photo tiles are counts the CSS fixes (`data-8b-fixed`): changing how many there are means editing the matching rules in `styles/scenes/`.

## Check
`npm run build` passes; 375 and 1440 px; reduced motion on; Firefox shows the finished static layout; console clean (no hydration warnings in `npm run dev`); `data-8b-placeholder` and Tallyhouse left only in class names.

## Tailwind CSS

- Tailwind CSS v4 is installed. The template's own CSS stays in `styles/`; use Tailwind classes for new parts and changes.
- This design's colours as Tailwind names, for `bg-`, `text-`, `border-` and the rest: `surface` #ffffff, `primary` or `on-surface` #0b0b0b, `secondary` #fe7141, `tertiary` #cdabfe, `sage` #d1ddd3, `caption` #595959, `muted-foreground` #a8a8a8. DESIGN.md's `muted` is `muted-foreground` here, because shadcn/ui uses `muted` for light backgrounds. Fonts: `font-google-sans`; `font-sans` is the body font. They are defined in `styles/tailwind-theme.css`. Use them instead of Tailwind's stock colours (`blue-500` and so on), so new parts match the page.
- Keep the first lines of `app/globals.css` (`@layer theme, base, template, components, utilities;` and the Tailwind imports). They put the template before Tailwind's utilities, so a Tailwind class always wins over the template's rules. Without them, classes lose wherever the template sets the same property.
- Tailwind's Preflight reset is off on purpose: the page relies on browser defaults in places (link underlines, heading sizes, button padding), and Preflight would change them. So new elements start with browser defaults too: set what you need with classes (`font-normal`, `no-underline`, `border-0`, `p-0`, `list-none`). Do not switch Preflight on.
- New CSS for the template's own classes goes inside `@layer template.sections { ... }`, not unlayered: unlayered CSS beats every Tailwind class.

## UI components

- Build new buttons, links, form fields, panels and badges from the template's own classes, as the existing ones are (the buttons in `components/sections/Fees.tsx`, for example). They carry the page's hover motion and focus styles, which a UI kit's components do not have:
  - buttons: `.m-btn`, `.m-btn-2` (inside: `.m-btn__arrow`, `.m-btn-2__icon`);
  - text links: `.m-link`, `.m-link-2`;
  - form fields: `.m-field` (inside: `.m-field__label`, `.m-field__input`);
  - badges and tags: `.m-badge`.
- A UI kit such as shadcn/ui, if your builder adds one, is for what the template does not have: dialogs, menus, tabs, date pickers, toasts. Its colour names (`background`, `foreground`, `primary`, `muted`, `accent`, `border`, `input`, `ring`...) and corner radius already point at this template's palette in `styles/tailwind-theme.css`, and a reset in the same file clears browser defaults inside its components only (they carry `data-slot`). Do not paste a UI kit's own colour variables over them.
