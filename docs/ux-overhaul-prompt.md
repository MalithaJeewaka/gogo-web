# GOGO website: UX fixes and improvements

You are a senior UI/UX and frontend engineer working in the `gogo-web` repository. Implement the fixes and improvements below. The audit behind this brief: https://claude.ai/artifact/FYPqamgw5XMWsFhFbDfoWK

## Who the site is for

GOGO Digital Labs is a Sri Lankan company. It sells business software (POS and retail, ERP, distribution), AI customer replies, websites and branding. The visitors are **non-technical business owners**: shop and supermarket owners, wholesalers, distributors, restaurant and service businesses. Many are 40 or older, browse on a phone, and read English or Sinhala. They don't care about technology. They care about:

- knowing their sales, stock and cash without chasing staff
- not losing customers who message at night
- being paid on time
- looking professional

Every word and every screen should answer one question for them: what changes in my business? Lead with their problem, show the change, then say how. Leave out framework names, architecture terms and buzzwords.

## Client decisions (11 December 2026): these override anything else in this brief

| Decision | Detail | Where in this brief |
|---|---|---|
| Real contact details | WhatsApp and phone **+94 74 354 8826** (wa.me format `94743548826`). Email **gogodigitallabs@gmail.com** | 1.2 |
| No team section | Remove the co-founder / leadership placeholder cards completely. "Meet the team" is no longer wanted | 1.1 |
| Booking modal | "Book a Demo" always opens in dark mode: make it follow the site theme. Rename the action to something business owners understand | 1.6 |
| Official logos | Use the supplied files in `Logos/` in place of the current logo | 1.7 |
| Hide product and industry pages | Temporarily switch off `/products/*` and `/industries/*`, and everything that links to them, without deleting the code | 1.5 |
| Navigation | Remove "Home" from the menu. Group the home page sections into clear menu categories | 4.6 |
| New careers page | Add `/careers` (and `/si/careers`) | 4.7 |

## Stack and project rules

- Next.js **16.5** (App Router), React 19.3, Tailwind CSS 4.3, framer-motion, @radix-ui (dialog, slider, tabs), lucide-react, three/ogl for WebGL.
- **Read `AGENTS.md` first.** This Next.js version has breaking changes. Before you write code that touches fonts, metadata/viewport, app icons, dynamic route params, `notFound`, Suspense or layouts, read the matching guide in `node_modules/next/dist/docs/`. Don't rely on memory of older Next.js.
- Site copy is in `lib/i18n.ts`, a `Dictionary` with `en` and `si` locales, read through `useLocaleCurrency()`. Some sections still hard-code English. While you're in a section, move its copy into the dictionary.
- Company facts (name, phone, WhatsApp, email) are in `lib/company.ts`.
- Theme: the `dark` class on `<html>`, managed by `components/layout/theme-context.tsx`. `components/layout/theme-provider.tsx` is a second implementation using the same storage key.
- Providers, navbar, footer, demo modal and `GlowCursor` are mounted in `components/layout/site-shell.tsx`.
- Home page composition: `components/pages/home-experience.tsx`. `/si` (`app/si/page.tsx`) renders the same component.
- Routes that actually exist: `/`, `/si`, `/solutions`, `/products/[slug]`, `/industries/[slug]`, and `/api/assessment`. The folders under `app/(agency)/` and `app/si/` (about, contact, pricing, careers, services, work…) and `app/api/contact` are **empty**. Delete the empty folders you don't use, so nobody mistakes them for pages.

## Ground rules

1. **Never invent facts.** That includes team members, client names, client results, testimonials, prices, certifications, job openings, salaries, benefits and response-time promises. Where a real value is needed and not supplied:
   - put it in a data file (`lib/company.ts`, `lib/site-content.ts`, `lib/careers.ts`) as `null` or an empty array;
   - make the UI **hide** that element, or show an honest empty state, rather than a placeholder;
   - list it in your final report under "Needs from the client".
2. **Keep both locales in sync.** Every new or changed English string needs a Sinhala counterpart in `lib/i18n.ts`. Write a natural Sinhala draft, then list every Sinhala string you wrote or changed in the final report, so a native speaker can review them.
3. **Sample numbers** used in demos (sales figures, stock counts) must look realistic in LKR, and each demo must carry one small visible line saying they are example figures.
4. **One name per action.** The main call to action is a *free business check* everywhere: navbar, hero, modal title, submit button, success message, sticky mobile bar and final call to action.
5. Don't add runtime dependencies unless a task says so or you can justify it in one line in the report. One-off scripts (e.g. image trimming) may use tools outside the project.
6. Don't commit, push or open pull requests unless the user asks. Work phase by phase, and at the end of each phase run the checks in "Verification".
7. Keep existing behaviour you aren't asked to change: currency toggle, language switch, theme toggle.
8. The navbar fixes in `components/layout/navbar.tsx` are already in the working tree but uncommitted: light-mode mobile menu, Contact link in the mobile menu, focus rings and aria state. Keep them while you restructure the menu in 4.6.

---

## Phase 1: broken items and client decisions (do first)

### 1.1 Remove the team cards
`components/sections/who-we-are-section.tsx:18-30` renders "Leadership Slot 01/02/03", plus "Co-founder" and "Director of Engineering" placeholders. The client doesn't want a team section.
- Delete the leadership data array and the card grid completely: no hidden flag, no empty slots. Remove any icons and imports that are now unused.
- Keep the mascot block and the three principle cards ("One Team, Four Crafts", "Plain Talk, Real Builds", "Global Reach, Local Roots"). Retitle the section as described in 4.2 ("Why owners work with us").
- Search the whole repo (`Leadership`, `Co-founder`, `founder`, `Director of Engineering`, `team`) and remove every other team placeholder, including in `lib/i18n.ts`, metadata and the footer.
- Remove "Needs from the client: team details" from any report or TODO.

### 1.2 Real contact details
In `lib/company.ts`:
```ts
contact: {
  email: "gogodigitallabs@gmail.com",
  phone: "+94 74 354 8826",
  phoneHref: "tel:+94743548826",
  whatsappNumber: "94743548826",
  whatsappDisplay: "+94 74 354 8826",
  whatsappPrefill: /* rewrite in plain words, see below */,
}
```
- Search the whole repo for `hello@gogodigitallabs.com`, `000 0000`, `0770000000` and `94770000000`, and replace every hard-coded copy with `companyConfig` values. Nothing should duplicate these strings.
- Check `app/api/assessment/route.ts`: if it sends or logs to an email address, use `companyConfig.contact.email`.
- `whatsappPrefill` (English): "Hello GOGO, I'd like a free business check for my business." Add a Sinhala version and pick by locale. Give `getWhatsAppUrl(message?, locale?)` a locale parameter.
- Everywhere the number appears as text, make it tappable (`tel:` for phone, `wa.me` for WhatsApp), at least 44px tall on touch screens, and `white-space: nowrap` so it never wraps mid-number.
- Use the WhatsApp brand icon (an SVG, not an emoji) on WhatsApp buttons, and give icon-only buttons an `aria-label`.

### 1.3 Links that point at nothing
These anchors point to sections that aren't on the home page: `#roi-calculator`, `#assessment`, `#industries`, `#products` and `#bi-command`. Used in:
- `components/layout/navbar.tsx` (desktop and mobile menus)
- `components/layout/footer.tsx:144-200`
- `components/sections/final-cta.tsx:80`
- `app/products/[slug]/page.tsx:57,100`
- `app/industries/[slug]/page.tsx:76,114`
- `app/solutions/page.tsx:33`

The new home page order (4.1) and navigation (4.6) define which anchors exist. When you're done:
- every in-page link resolves to an element with that `id`;
- no link points to a product or industry page while they're hidden (1.5);
- links from other pages (e.g. `/careers`) use `${localePrefix}/#id`.

Add the automated anchor check described under Verification.

### 1.4 Concept work shown with real-looking results
`components/sections/selected-work-section.tsx`: "Serendib Direct AI Concierge" is tagged "Concept Prototype" but shows outcomes ("3.8× faster quote turnaround", "98% automated lead capture").
- Add `kind: "client" | "concept"`. A concept card shows "What it would do" in place of an outcome, with no percentages, multipliers or metric chips.
- For client cases (Ceylon Mart, Kandy Craft Roasters), add `verified: boolean` (default `false`). Show the numeric outcome only when `verified` is true; otherwise show the outcome as a plain sentence without numbers. List these under "Needs from the client".

### 1.5 Hide the product and industry pages for now (reversible)
The client wants `/products/*` and `/industries/*` switched off, but the code kept so they can return.
- Add `lib/features.ts`:
  ```ts
  export const features = { productPages: false, industryPages: false } as const;
  ```
- In `app/products/[slug]/page.tsx` and `app/industries/[slug]/page.tsx`: when the flag is off, call `notFound()` (check the Next 16 docs for `notFound` and for `generateStaticParams` returning an empty list). Exclude them from any sitemap, and set `robots: { index: false }` in their metadata while hidden.
- Remove from view while the flags are off, and from both locales:
  - the **Products** and **Industries** mega menus and their mobile links in `navbar.tsx` (the whole `activeMenu === "products" | "industries"` UI). The mega-menu panel component itself is reused in 4.6;
  - the product and industry links in `footer.tsx`;
  - links in `app/solutions/page.tsx`, `components/sections/products-section.tsx` and `industries-section.tsx`;
  - any "Explore Architecture", "Open Blueprint" or "Book POS Demo" buttons.
- Don't add `products-section.tsx` or `industries-section.tsx` to the home page while the flags are off.
- Leave a short comment at each place you gate (`// Hidden while features.productPages is false`), so switching them back on is a one-line change plus this search.
- The dark-mode work for these pages (originally 1.5 in the audit) is **deferred**: list it under "When product/industry pages return" in the report, with the note that both pages hard-code `bg-white` / `bg-[#F7F7FA]` and have no `dark:` styles.

### 1.6 Free business check modal: theme and naming
**Bug:** the modal always looks dark. The cause is hard-coded dark styles, not the theme logic:
- `components/ui/dialog.tsx:36`: `bg-[#0C0C12] border-white/12`, a black shadow, overlay `bg-black/75`, and the close button `bg-white/[0.06] text-zinc-400`;
- `components/layout/demo-modal-context.tsx:79`: inputs `bg-[#151520] text-white border-white/10`; labels `text-zinc-300`; success panel `text-white` / `text-zinc-300`; eyebrow `text-[#D8C4FF]`.

The Radix portal renders inside `<html>`, so `dark:` variants work. Fix it this way:
- Give every hard-coded colour a light value and a `dark:` value (or the Phase 2 tokens): light panel white with a `zinc-200` border and a soft shadow; overlay `bg-zinc-900/40` in light and `bg-black/75` in dark; inputs white with a `zinc-300` border, `zinc-900` text and `zinc-500` placeholder in light.
- Check the modal opened in light mode and in dark mode, and toggle the theme while it is open.

**Rename the action.** "Book a Demo" means nothing to a shop owner, and the form actually posts to `/api/assessment`. Call it a **free business check** everywhere:

| Place | Now | New (English) |
|---|---|---|
| Navbar button (`t.nav.bookDemo`) | Book a Demo | Free business check |
| `BookDemoButton` default label | Book a Free Demo | Get a free business check |
| Modal title | Book a Free Live Demo | Get your free business check |
| Modal description | (current) | "Tell us a little about your business. We'll call or WhatsApp you to arrange a short visit or call, then show you what's costing you time and money." |
| Submit button | (current) | Request my free check |
| Success message | (current) | "Request received. We'll contact you on {phone}." Plus a "Chat on WhatsApp now" button |
| Final CTA secondary (`t.finalCta.secondary`) | Book a Free Demo | (removed, see 4.2) |
| `app/solutions/page.tsx` | Book Consultation | Get a free business check |

- Rename the i18n key `nav.bookDemo` to `nav.freeCheck`, and `BookDemoButton` to `FreeCheckButton` (`components/pages/free-check-button.tsx`). Update every import, and write Sinhala for all strings.
- The "interest" field defaults to "Point of Sale & Retail Management", a product name. Replace it with a plain choice labelled "What do you need help with?": *Billing and stock* · *Answering customer messages* · *Getting more enquiries online* · *Branding* · *Not sure yet* (default). Keep sending the value to `/api/assessment`. Check the route still accepts it, and update the route if it validates the old values.

**Form usability**, since this is the main conversion point:
- Inputs at least 16px font size. They're `text-sm` (14px) now, which makes iPhones zoom in when a field is tapped.
- Every input has a visible `<label htmlFor>`. Use the right `type`, `autocomplete` and `inputmode`: name → `autocomplete="name"`, company → `organization`, phone → `type="tel" autocomplete="tel" inputmode="tel"`, email → `type="email" autocomplete="email"`.
- Ask only what's needed: name, phone or WhatsApp number (required), business name, what they need help with. Make email optional.
- Show errors next to the field in plain words ("Please add a phone number so we can reach you"), not only at the top.
- Focus the first field when the modal opens and return focus to the button that opened it when it closes. Escape closes it. Disable the submit button and show "Sending…" while submitting.
- On phones the modal becomes a full-width bottom sheet with the submit button always visible (`max-h` plus an internal scroll area and a sticky footer), respecting `env(safe-area-inset-bottom)`.
- Remove the tracked-capitals eyebrow pill at the top of the modal.

### 1.7 Official logos and app icon
The client supplied three files in `Logos/` (repo root). All three are RGBA PNGs with transparent backgrounds and large empty margins:

| File | Size | Artwork bounds (x1, y1, x2, y2) | Use |
|---|---|---|---|
| `Gogo Logo Puple.png` | 3110×1748 | 103, 444, 2941, 1440 | Light backgrounds: purple speech bubble, white "GO", dark "GO", dark "Digital Labs" |
| `Gogo Logo Dark Purple T.png` | 2992×1683 | 55, 411, 2893, 1419 | Dark backgrounds: purple bubble, dark "GO", **white** "GO", white "Digital Labs" |
| `App icon 1.png` | 1080×1080 | 152, 152, 929, 929 | Favicon and app icons: white "GO" bubble on a purple rounded square |

Steps:
1. Trim each file to its artwork bounds plus about 2% padding (e.g. Pillow `Image.getchannel("A").getbbox()`). Export:
   - `public/brand/gogo-logo-on-light.webp` and `public/brand/gogo-logo-on-dark.webp`: about 640px wide (2× the largest display size), lossless or quality ≥ 90, transparency kept;
   - keep trimmed PNG copies beside them only if something needs PNG (e.g. ElectricLogo tracing, see step 4).
2. Replace the hand-drawn SVG in `components/ui/gogo-logo.tsx` with the real images through `next/image`:
   - Render **both** images and switch with CSS (`block dark:hidden` / `hidden dark:block`), not with the JS theme value. This avoids a wrong logo flashing before hydration.
   - Add a `surface?: "auto" | "light" | "dark"` prop. `"auto"` follows the theme; `"light"` / `"dark"` force one image for sections whose background doesn't change with the theme (e.g. a footer that is always dark).
   - Set `width`/`height` from the trimmed aspect ratio so nothing shifts while it loads. Use `alt="GOGO Digital Labs"` and `priority` in the navbar.
   - Keep the existing `size` prop (sm/md/lg) mapped to heights. Navbar about 32px tall on desktop and about 28px on phones, footer about 40px. Check that "Digital Labs" stays legible at the navbar size; if it doesn't, mention it in the report rather than altering the artwork.
3. Update every `GogoLogo` use (`navbar.tsx`, `footer.tsx`) and check both themes. The footer background decides `surface`.
4. `components/sections/final-cta.tsx:24` feeds `/references/Gogo_Logo_Dark_Purple.webp` into `ElectricLogo`. Point it at the new dark logo, and at the light logo in light mode if 2.3 keeps the logo visible there. `ElectricLogo` traces the image's alpha, so confirm the trace still works with the trimmed file.
5. **App icon:** replace the default `app/favicon.ico` and add app icons using the Next 16 file conventions (`app/icon.png`, `app/apple-icon.png`; read the docs for exact names and sizes):
   - `favicon.ico` with 16, 32 and 48px images, cropped to the purple square (bounds above) so it reads at 16px;
   - `icon.png` 512×512 with transparency;
   - `apple-icon.png` 180×180 on an **opaque** background (iOS fills transparency with black): flatten onto the icon's own purple so the square fills the frame.
6. Optional, if the docs make it easy: an Open Graph image (`app/opengraph-image.png`, 1200×630) with the on-light logo centred on white or on the brand purple.
7. Afterwards, move the originals out of the repo root into `assets/brand-source/` (not served). Delete `public/references/*` if nothing references it any more (search first).
8. Note in the report: the app icon and the dots in the light logo use a blue-violet (about `#6B69CF`) that differs from the site's brand purple `#8C67CE`. Don't recolour anything; just flag it for the client.

---

## Phase 2: colour, contrast and theming

### 2.1 Shared colour tokens
Colours are hard-coded hex values across components; that's how the modal and the product pages ended up dark-only. In `app/globals.css`, define semantic tokens with light and dark values, expose them to Tailwind 4 through `@theme`, and use them in every component you touch:

| Token | Light | Dark | Use |
|---|---|---|---|
| `surface` | `#FAFAFC` | `#060609` | page background |
| `surface-raised` | `#FFFFFF` / `#F4F4F8` | `#14141E` | cards, panels, modal |
| `ink` | `#18181B` | `#F4F4F6` | main text |
| `ink-muted` | `#52525B` | `#A1A1AA` | secondary text (check ≥ 4.5:1) |
| `line` | `#E4E4E7` | `rgba(255,255,255,.12)` | borders |
| `brand-purple` | `#8C67CE` | `#8C67CE` | fills, icons, large type |
| `brand-purple-text` | `#815FBE` or darker | `#CDBDF2` | purple text and links |
| `brand-green-text` | `#108331` | `#6EE794` | green text |
| `brand-pink-text` | `#C2455C` | `#FF8EA4` | pink text |
| `brand-yellow-text` | `#8A6F00` | `#FBCA00` | yellow text (rarely) |

Treat these values as starting points. Measure each final pair against WCAG AA: 4.5:1 for normal text, 3:1 for text ≥ 24px, or ≥ 18.66px bold.

### 2.2 Contrast failures to fix (measured in light mode)

| Where | Now | Ratio | Fix |
|---|---|---|---|
| Hero word "Faster." | `#FBCA00` on white | 1.5 | One colour for the whole headline |
| Section eyebrow pills ("What we do", "How it works", …) | `#D8C4FF` on `#FAFAFC` | 1.5 | Remove the eyebrows (4.3) |
| Green text ("Outcomes") | `#15AD41` on `#F7F7FA` | 2.8 | `brand-green-text` |
| Pink text | `#FC5A78` on `#F7F7FA` | 2.9 | `brand-pink-text` |
| Green and pink chips, WhatsApp button | white on `#15AD41` / `#FC5A78` | 3.0 | Keep the fill, use `#18181B` text (≈ 6:1) |
| Purple labels and links | `#8C67CE` on `#F7F7FA` | 4.0 | `brand-purple-text` |
| Purple chips with white text | white on `#8C67CE` | 4.3 | Fill `#8663C6` or darker, or 14px+ bold |
| Footer "සිංහල (/si)" link | `#FBCA00` on `#F4F4F8` | 1.4 | `brand-yellow-text`, or `ink` |

Afterwards, re-run the contrast check on every page in both themes. The goal is zero AA failures on text.

### 2.3 Final call to action in light mode
`components/sections/final-cta.tsx`: in light mode the ElectricLogo glow becomes a grey haze behind the headline, and the white "Let's Build Your Future" button disappears on the near-white background.
- Either put the whole section on a solid deep brand band (e.g. `#2A1850`) with white text in both themes, and use the on-dark logo; or, in light mode, render the logo without glow at lower opacity. Choose one and say why.
- Keep **one** primary button (copy in 4.2). Show the WhatsApp number as tappable text under it.

### 2.4 Theme flash and browser colour
- `app/layout.tsx` hard-codes `<html className="dark">`, and the saved theme is applied only after hydration (`theme-context.tsx`), so light-mode visitors see a dark flash.
- Apply the saved theme before first paint. Use a tiny inline script in the root layout that reads `localStorage["gogo-theme"]`, falls back to `prefers-color-scheme`, and sets the class and `color-scheme`. Check the Next 16 docs for how to include it.
- Give `viewport.themeColor` a light and a dark value using media queries (check the Next 16 `Viewport` docs).
- Delete whichever of `theme-context.tsx` / `theme-provider.tsx` is unused, and update the imports.

---

## Phase 3: phone and tablet

Test at 360, 390, 768, 820 and 1024px, and at 1440px.

### 3.1 Before/after comparison (`components/sections/gogo-simulator.tsx`)
On phones and tablets the split slider starts at 50/50 and cuts both halves mid-word ("Manual typir…" against "…l Core &"). The hint says "Sweep your cursor", which makes no sense on touch screens.
- **Below 1024px:** replace the split with a full-width two-state switch (segmented control "Before" / "After", `role="tablist"`). Each state shows its complete content. Swiping horizontally also switches. Animate the change in ≤ 250ms.
- **At 1024px and above:** keep the drag slider. Fix the hint copy (4.2) and make sure it works from the keyboard (arrow keys, `role="slider"`, `aria-valuenow`).
- The labels under the slider ("← Without GOGO", "50 / 50 Split", "With GOGO →") are 15–16px tall. Make them real buttons with at least 44px of height.

### 3.2 A way to act on phones
The navbar's call-to-action button is `hidden sm:inline-flex`, so phones have no booking or contact action in the first screen.
- Add a **sticky bottom action bar** for viewports < 1024px. It appears after the visitor scrolls past the hero and hides while the mobile menu or the modal is open. It holds "Free business check" (opens the modal) and "WhatsApp" (`getWhatsAppUrl`), each half the width, at least 48px tall.
- Respect `env(safe-area-inset-bottom)`. Add bottom padding to the page so the bar never covers the footer.

### 3.3 Minimum text size
The home page has about 63 text elements at 9–11px, mostly monospace labels in the "What we do" demos, case-study chips, process tags and the hero eyebrow.
- Minimum 12px anywhere, and 13px for anything the visitor needs to read.
- Use the normal sans font for labels and sentence case, not tracked capitals.

### 3.4 Touch targets
Every interactive element needs a hit area of at least 24×24px (WCAG 2.2). Primary touch controls should be 44px tall. Known offenders: the slider labels; the footer links and contact links (16px tall); the "What we do" sample-question chips.

### 3.5 Tablet hero (`components/sections/hero-section.tsx`)
At 820×1180 the hero fills the whole screen, and in dark mode the brightest WebGL lines run across the subtitle.
- Limit the hero to about `85svh` on tablet.
- Add a soft scrim behind the text block, or reduce the line intensity behind it, so the subtitle passes 4.5:1.

### 3.6 Mascot on every screen size
`hero-section.tsx:36` hides the mascot below `lg`. Show it on phones and tablets at a smaller size, never overlapping the headline or buttons.

### 3.7 Custom cursor
`GlowCursor` is mounted site-wide in `site-shell.tsx`. Make sure it doesn't mount for `(pointer: coarse)` or `prefers-reduced-motion: reduce`.

---

## Phase 4: content, navigation and careers

### 4.1 New home page order (`components/pages/home-experience.tsx`)
Give every section a stable `id`; the navigation (4.6) depends on them.

| # | Section | Component | `id` | Status |
|---|---|---|---|---|
| 1 | Hero: their problem, plus two ways to act | `hero-section.tsx` | `top` | rewrite |
| 2 | Your day, before and after | `gogo-simulator.tsx` | `before-after` | rewrite copy, keep `simulator` as an alias if old links exist |
| 3 | Four things we fix | `what-we-do-section.tsx` | `what-we-fix` | rewrite copy |
| 4 | The 7:30 AM message | `daily-briefing.tsx` | `morning-message` | exists, not on the page; add back |
| 5 | What you'd save | `roi-calculator.tsx` | `savings` | exists, not on the page; add back |
| 6 | Our work | `selected-work-section.tsx` | `our-work` | rewrite |
| 7 | How we work | `process-section.tsx` | `how-we-work` | rewrite |
| 8 | Why owners work with us | `who-we-are-section.tsx` | `why-us` | team cards removed (1.1) |
| 9 | Free business check | `assessment-section.tsx` | `free-check` | exists, not on the page; add back, with WhatsApp beside it |
| 10 | Final call to action | `final-cta.tsx` | n/a | rewrite |

- Before adding back each existing section, review it at all widths and in both themes, and apply Phases 2–3 to it.
- Don't add `products-section`, `industries-section` or `bi-command-center` while product and industry pages are hidden. Leave `ai-section`, `signature-features`, `technology-section`, `transformation-section`, `our-approach`, `why-choose-us` and `about-section` out too.
- In the assessment section, use the same plain "What do you need help with?" options as the modal (1.6), and the same 16px / label / error rules.

### 4.2 Copy, section by section
Write the English below and Sinhala equivalents, all in `lib/i18n.ts`. Adjust wording if it doesn't fit the layout, but keep the meaning and the plain register.

**Hero**
- Remove the eyebrow "Ready. Set. GOGO." and the rotating words (`hero.rotating`).
- Headline: "Stop running your business from notebooks, Excel and WhatsApp."
- Subtitle: "We set up billing, stock, accounts and customer replies in one place, so you can check today's sales from your phone."
- Service chips become outcome chips: "Answer customers 24/7" · "Know your stock" · "Get more enquiries online" · "Look professional". They're labels, not links.
- Buttons: primary "Get a free business check" (opens the modal), secondary "WhatsApp us".

**Before / after (simulator)**
- Remove the eyebrow "Interactive Transformation Centerpiece".
- Title: "Your day, before and after GOGO". Desktop hint: "Drag the line to compare". No hint on phones.
- Tabs: "Customer messages" · "Stock and billing" · "Your website" · "Your brand".
- Rewrite each side in owner language: one short sentence plus three short lines. Example for the website tab:
  - Before: "Your website looks old and nobody enquires." Points: "Slow to open on a phone" · "No easy way to ask a question" · "Orders copied by hand from WhatsApp".
  - After: "A website that brings you enquiries." Points: "Opens instantly, even on mobile data" · "Enquiries arrive straight on WhatsApp" · "Shows what's in stock and takes payment".
- Add a small "Example figures" line under the panel.

**Four things we fix** (`what-we-do-section.tsx`)
- Title: "Four things we fix for growing businesses". Subtitle: "Try the examples below."
- Cards: "Customers get answers at 2 AM" · "Sales, stock and cash on one screen" · "A website that brings enquiries" · "A brand people remember".
- Remove monospace micro-labels ("TAP A MESSAGE", "UNIFIED LEDGER", "1440px · 0.4s").

**Morning message** (`daily-briefing.tsx`): title "Every morning at 7:30, your business in one message"; greeting "Good morning" (not "Director").

**Savings calculator** (`roi-calculator.tsx`): title "See how much time and money you'd get back". Use plain labels ("Hours back each week", "Money saved each month", "Pays for itself in"). Keep the disclaimer at ≥ 13px.

**Our work** (`selected-work-section.tsx`): title "Businesses like yours, after GOGO". Rename the parts to "The problem" / "What we did" / "What changed". Remove tech terms: e.g. "One billing system for all three branches, which keeps working when the internet drops." Replace the empty gradient boxes with an `image: string | null` slot; when null, show a clean illustration built from the case's category icon, not an empty box. Remove the "↗" link icons on cards, because case detail pages don't exist.

**How we work** (`process-section.tsx`): keep the three steps (numbering is right here, since it's a sequence), and add what the owner gets at each one:
1. "Spot the bottleneck": "We visit or call, then show you what's costing you time and money."
2. "Build and preview": "Every week you try the real screens, not slides."
3. "Launch and support": "We train your staff in Sinhala or English and stay on call."
Turn the monospace tags into small normal-case labels ("Days 1–3", "Weekly", "After launch"). Don't link to a pricing page; none exists.

**Why owners work with us** (`who-we-are-section.tsx`, team cards removed): title "Why owners work with us". Keep the mascot block and the three principles, rewritten plainly: "One team for software, websites, AI and branding" · "Plain talk, no tech jargon" · "Based in Colombo, working with businesses across Sri Lanka and abroad".

**Free business check** (`assessment-section.tsx`): title "Get a free business check"; subtitle "Tell us what slows your business down. We'll show you what to fix first."; WhatsApp alternative "Prefer WhatsApp? Message us on +94 74 354 8826".

**Final call to action** (`final-cta.tsx`): remove the eyebrow; title "Tell us what slows your business down."; subtitle "We'll show you what to fix first. The first check is free."; one button "Get a free business check"; WhatsApp number as text below.

**Footer:** tagline "Software, websites and AI for growing Sri Lankan businesses." Contact column: WhatsApp and phone +94 74 354 8826, email gogodigitallabs@gmail.com, Colombo. Link columns mirror the new navigation (4.6) plus Careers. No product or industry links while they're hidden.

### 4.3 Remove template chrome site-wide
- Remove the tracked-capitals eyebrow pills above section headings (`components/ui/section-header.tsx` and inline ones). Headings must state the point on their own.
- Remove monospace from labels that aren't code.
- Don't append "→" to every link. Arrows stay only on buttons that move the visitor forward.

### 4.4 Words to replace everywhere

| Replace | With |
|---|---|
| AI Solutions / Software Dev / Web Dev | Answer customers 24/7 / Know your stock / Get more enquiries online |
| Trilingual intent extraction, Neural Core | Replies in Sinhala, Tamil and English |
| 0.4s Next.js edge performance, sub-second | Opens instantly, even on mobile data |
| Unified Ledger, one OS | Sales, stock and cash on one screen |
| Offline-first / offline-resilient | Keeps billing when the internet drops |
| Role-based permissions, audit logs | Each cashier has a login, so you see who did what |
| SKU engine, batch & expiry, multi-UoM | Tracks every item, including expiry dates and pack sizes |
| Live telemetry, Executive pulse | Today's numbers, live |
| Blueprint, Architecture | How it works |
| Book a Demo / Book Consultation | Get a free business check |

### 4.5 Product and industry pages
Deferred while hidden (1.5). Record in the report, for when they return:
- restructure them as plain promise → "What it does" → "What changes for you" → "For your IT person" (folded `<details>`) → real screenshot slot → optional starting price;
- add dark-mode styles;
- rewrite the copy using 4.4.

### 4.6 Navigation: group the home page into categories
Remove **Home** from the menu (the logo already goes home, with `aria-label="GOGO Digital Labs, home"`). Replace Home, Simulator, Products, Industries and ROI with grouped categories that match the new page order:

| Menu item | Type | Opens / links to | One-line description shown in the panel |
|---|---|---|---|
| **What we fix** | dropdown | Before and after (`#before-after`) · Four things we fix (`#what-we-fix`) · Your morning message (`#morning-message`) | "See your day with and without GOGO" · "Customer replies, stock, website, brand" · "Your business summary every morning" |
| **Results** | dropdown | Savings calculator (`#savings`) · Our work (`#our-work`) | "Work out the hours and money you'd save" · "Businesses we've helped" |
| **How we work** | link | `#how-we-work` | n/a |
| **Careers** | link | `/careers` | n/a |
| **Contact** | link | `#free-check` | n/a |

Right side: theme toggle, currency, EN/සිං, and the primary button **"Free business check"** (opens the modal).

Behaviour:
- **Desktop (≥ 1024px):** reuse the existing mega-menu panel (from the removed Products/Industries menus) as a compact dropdown: an icon, the label and the one-line description per item. It opens on click and keyboard (Enter/Space/ArrowDown), with `aria-expanded`, `aria-controls` and `aria-haspopup`; arrow keys move between items; Escape closes and returns focus to the trigger. Clicking outside closes it, as now.
- **Scroll-spy:** highlight the current category while scrolling the home page (IntersectionObserver on the section `id`s), and set `aria-current="location"` on the active item.
- **Smooth scrolling** to anchors with `scroll-margin-top` equal to the navbar height, so headings aren't hidden under the fixed navbar. Turn smooth scrolling off under `prefers-reduced-motion`.
- **Mobile and tablet (< 1024px):** the menu panel lists the categories as **accordion groups** (category heading as a button, items underneath, the first group open by default), then How we work, Careers, Contact, then the currency toggle and a full-width "Free business check" button. Tapping an item closes the menu and scrolls. Every row is at least 48px tall.
- **From other pages** (e.g. `/careers`), the same items link to `${localePrefix}/#id`. Opening `/#savings` directly lands on the section with the navbar offset applied.
- Labels in both locales in `lib/i18n.ts` (replace the old `nav` keys: `home`, `simulator`, `products`, `industries`, `roi`, `bookDemo`).
- The footer link columns mirror these categories.

### 4.7 Careers page (`/careers` and `/si/careers`)
Create the page with the same shell, theme support and locale handling as the rest of the site. Put it where the routing structure from 6.2 says it belongs, and delete the empty `app/(agency)/careers` and `app/si/careers` folders if you don't use them.

**Data:** `lib/careers.ts`:
```ts
export type Role = {
  slug: string; title: string; type: "Full-time" | "Part-time" | "Internship" | "Contract";
  location: string;        // e.g. "Colombo (on-site)", "Remote (Sri Lanka)"
  summary: string;         // one or two sentences
  youWill: string[];       // what the person will do
  youHave: string[];       // what they need
};
export const openRoles: Role[] = []; // the client fills this in. Never invent roles.
```

**Page structure** (owner-friendly tone, but written for candidates):
1. **Intro:** title "Work with GOGO". Subtitle: "We build software, websites, AI tools and brands for growing businesses. If you like solving real problems for real business owners, we'd like to hear from you." Use only facts already on the site: Colombo based; AI, software, web and branding under one roof; plain talk with clients.
2. **What you'd work on:** the four kinds of work (business software, AI customer replies, websites, branding), each with one line about what it means day to day, built from the "Four things we fix" content. No claims about client counts, awards or growth.
3. **How we work together:** reuse the three principles from "Why owners work with us" (one team; plain talk; local roots, worldwide reach).
4. **Open roles:**
   - when `openRoles` has entries: each role as an expandable row (title, type, location, summary; expanding shows "You will" / "You have" lists and an "Apply for this role" button);
   - when it's **empty** (the default): a clear empty state: "We don't have open roles right now, but we're always happy to meet good people. Send us your CV and tell us what you'd like to work on." Never show fake listings.
5. **How to apply:** "Email your CV (and portfolio, if you have one) to gogodigitallabs@gmail.com with the role name in the subject." Show the address as text with a **Copy email** button and a `mailto:` link prefilled with the subject `Application: <role or "General">`. Add an optional "Message us on WhatsApp" link. Don't promise response times or hiring steps unless the client supplies them (`hiringSteps: string[] | null` in `lib/careers.ts`; render only if not null).
6. No team photos or names (client decision).

**Details:**
- Metadata: title "Careers | GOGO Digital Labs", a plain description, and `si` versions.
- When `openRoles` is non-empty, add `JobPosting` structured data per role (JSON-LD). Check the Next 16 docs for how to add JSON-LD.
- Responsive and dual-theme like the rest of the site; same type scale and tokens; mascot optional (small, static).
- Add Careers to the navbar (4.6), the mobile menu and the footer, in both locales.

---

## Phase 5: creative elements and motion

### Motion budget (follow strictly)
- Only **two** pieces of automatic motion on the home page: the hero entrance on load, and "chaos to order" (5.1). Everything else moves only in response to a tap, click, drag or focus.
- Don't fade and slide up every section on scroll, and don't animate hover on every card.
- Interface transitions take 150–250ms, ease-out, and closing is faster than opening. Animate `transform` and `opacity` only.
- `MotionConfig reducedMotion="user"` is already set in `site-shell.tsx`. Also make every WebGL/canvas component (`WebThreads`, `LaserFlow`, `LightRays`, `ElectricLogo`, `ai-3d-core`, `connected-field-canvas`, `GlowCursor`) show a still final frame under `prefers-reduced-motion: reduce`, and pause when off screen (IntersectionObserver) or when the tab is hidden.

### 5.1 Chaos to order (the one signature moment)
In the before/after section: paper receipts, a messy spreadsheet, a notebook page and unread WhatsApp bubbles float loosely. As the section scrolls into view on desktop, or when the visitor switches to "After" on phones, they slide together and settle into one clean phone screen showing "Today's sales", "Running low: 3 items" and "Owed to you". Build it with framer-motion (`layout`/`layoutId`, `useScroll` + `useTransform`) using SVG or CSS shapes. Under reduced motion, show the settled state. Keep it smooth on a mid-range Android phone: no filters or blend modes on moving elements.

### 5.2 Mascot as a guide
Use the mascot (`public/mascot/mascot-cutout.png`, `public/mascot/image.webp`) in the hero (waving, with a gentle idle bob that stops under reduced motion), and statically near the calculator and the free-check form. Build a `Mascot` component with a `pose` prop that falls back to the default image, so extra poses from the client drop in later. Don't generate or draw new mascot art.

### 5.3 The 7:30 AM message
Make `daily-briefing.tsx` look like a phone receiving a WhatsApp-style message that types itself in when the visitor presses "Play". Content in LKR, marked as example figures: yesterday's sales, three items running low, two customers who owe money, one approval waiting.

### 5.4 Hours you get back
In `roi-calculator.tsx`, lead with time: a ring that fills to "hours back each week", with the money figure counting up when inputs change, in the visitor's selected currency. On phones, keep the result visible while the inputs are being changed (a slim sticky result bar).

### 5.5 Ask it something
The AI demo in `what-we-do-section.tsx` becomes a full-width chat on phones. Offer three sample questions, one of them in Sinhala. Tapping one shows the customer bubble, then "typing…" (≤ 800ms), then the reply with a "Checked by a person" badge. Make sample chips at least 44px tall.

### 5.6 Real places and real screens
Prepare `image: string | null` slots for client shop photos, receipts and real product screenshots in "Our work". Keep **at most one** decorative WebGL effect on the home page (the hero). Remove or replace the purely decorative others and list them in the report.

---

## Phase 6: engineering

1. **Fonts.** `globals.css` names "Geist" but never loads it, so each device falls back differently. There's no Sinhala font, so "සිං" broke in testing. Load a Latin font and **Noto Sans Sinhala** through `next/font` (read the docs first), wire them to `--font-sans`, and check that Sinhala renders on `/si`, `/si/careers` and in the language switch.
2. **`lang` attribute.** `app/layout.tsx` always sets `lang="en"`, so `/si` is announced as English. Read the Next 16 layout docs and choose a clean approach (e.g. separate root layouts per locale with route groups, or a locale segment). Explain the choice in the report. Keep the current URLs working: `/`, `/si`, `/careers`, `/si/careers`, `/solutions`.
3. **Dynamic route error.** In development, `/products/[slug]` and `/industries/[slug]` log "params or searchParams accessed outside of `<Suspense>`", even though `generateStaticParams` already exists. Look at the docs for the cause and fix it, or confirm the error goes away once the pages are gated by 1.5. Say which in the report.
4. **Metadata.** Replace the jargon in `companyConfig.description` and the keywords with plain wording (no product or industry keywords while those pages are hidden). Give `/careers` its own title and description.
5. **`/solutions`.** Check that it still makes sense with products and industries hidden. If it's mostly links to them, gate it with the same flags, or retarget it, and say what you did.

---

## Verification (run after every phase)

1. `npx tsc --noEmit` and `npm run lint`: no new errors.
2. `npm run build` passes (at least at the end of Phases 1, 4 and 6).
3. Visual and automated check with Playwright (install it in a temp folder, not as a project dependency). For `/`, `/si`, `/careers` and `/si/careers`, at **360, 390, 820, 1024 and 1440px**, in **light and dark** (set `localStorage["gogo-theme"]` before load). Scroll through each page, then assert:
   - `document.documentElement.scrollWidth <= clientWidth` (no sideways scroll)
   - no visible text under 12px
   - no interactive element smaller than 24×24px
   - no text below WCAG AA contrast against its actual background
   - every in-page anchor (`#x`, `/#x`) has a matching `id` on the target page
   - no link to `/products/*` or `/industries/*`, and both return 404
   - no console errors or page errors
   - no remaining `Leadership`, `Co-founder`, `000 0000` or `hello@gogodigitallabs.com` text (search the source too)
   - Screenshot each section, and look at the screenshots yourself: check for overlaps, clipped text, empty boxes and unreadable areas.
4. **Free business check modal:** open it from the navbar, hero, sticky bar and final CTA, in light and in dark mode. Check that it matches the theme, inputs are 16px, labels are tied to inputs, errors appear next to fields, it works as a bottom sheet on phones, and focus is managed. Submit once against the dev server, and check the request body and success message.
5. **Logo:** in both themes the correct logo shows with no flash on reload. The favicon and the apple touch icon appear in the built `<head>`.
6. **Navigation:** keyboard through both dropdowns; scroll-spy highlights the right category; anchors land below the navbar; the mobile accordion works; links from `/careers` back to home sections work.
7. **Reduced motion:** emulate `prefers-reduced-motion: reduce`. Nothing moves on its own, and every animated element shows its final state.

## Final report (what to hand back)

1. What changed, per phase, with file links.
2. Verification results: the check output, plus any remaining failures with reasons.
3. **Needs from the client:** confirmation of the Ceylon Mart and Kandy Craft figures (and permission to name them); client photos and product screenshots; open roles and hiring steps for the careers page; whether the free check really is free, and what it includes (visit or call); extra mascot poses (optional); and whether the app-icon blue-violet should match the brand purple.
4. **Sinhala strings for review:** each key with the English and the Sinhala you wrote.
5. **When product/industry pages return:** the deferred work from 1.5 and 4.5.
6. Anything you chose not to do, and why.
