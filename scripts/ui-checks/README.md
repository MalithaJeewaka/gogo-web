# UI checks (Playwright)

Automated checks from the UX brief (`docs/ux-overhaul-prompt.md`, "Verification").
Playwright is **not** a project dependency: install it in a separate folder.

```bash
# once, outside the repo
mkdir -p ~/gogo-ui-checks && cd ~/gogo-ui-checks
npm init -y && npm i -D playwright && npx playwright install chromium

# build and start the site
npm run build && npx next start -p 3200

# run from that folder (the scripts import "playwright" from there)
cp <repo>/scripts/ui-checks/*.mjs .
node check.mjs http://localhost:3200 out "/,/si,/careers,/si/careers,/work" "360,390,820,1024,1440" "light,dark" --shots
node modal.mjs http://localhost:3200 out/modal
node behaviour.mjs http://localhost:3200 out/behaviour
```

On Git Bash for Windows, prefix the commands with `MSYS_NO_PATHCONV=1` so `/` page paths aren't rewritten.

- `check.mjs`: sideways scrolling, text under 12px, tap targets under 24×24px, WCAG AA text contrast,
  every in-page anchor (`#x`, `/#x`, `/si#x`) has a matching id, no links to hidden product/industry pages
  (and they return 404), console errors, banned placeholder text, full-page screenshots.
- `modal.mjs`: the free business check form in both themes, as a bottom sheet on phones, field errors,
  focus handling, and one real submit (country code + number, several "What do you need help with?" choices).
- `behaviour.mjs`: no theme flash, correct logo per theme, menu keyboard use, scroll-spy, anchor offset,
  mobile accordion, sticky action bar, before/after controls, the looping phone animation (plays on its own,
  pauses, Before/After jump), the "Why businesses work with us" reasons, no Sinhala script on English pages,
  reduced motion.

The contrast check reads background colours, not images or gradients: items marked `[bg-image]` need a manual look.
