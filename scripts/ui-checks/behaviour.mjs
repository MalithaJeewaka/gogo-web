// Usage: node behaviour.mjs <baseUrl> <outDir>
import { chromium } from "playwright";
import fs from "node:fs";
import path from "node:path";

const [base, outDir] = process.argv.slice(2);
fs.mkdirSync(outDir, { recursive: true });
const browser = await chromium.launch();
const results = {};
const ok = (name, pass, detail = "") => {
  results[name] = pass ? "PASS" : `FAIL ${detail}`;
};

async function newPage({ width = 1440, height = 900, theme, mobile = false, reducedMotion, colorScheme } = {}) {
  const ctx = await browser.newContext({
    viewport: { width, height },
    isMobile: mobile,
    hasTouch: mobile,
    reducedMotion: reducedMotion ?? "no-preference",
    colorScheme: colorScheme ?? "light",
  });
  await ctx.addInitScript((t) => {
    if (t) localStorage.setItem("gogo-theme", t);
    // Record the <html> class the moment <body> starts parsing (before any paint of content)
    new MutationObserver((_, obs) => {
      if (document.body && window.__firstClass === undefined) {
        window.__firstClass = document.documentElement.className;
        obs.disconnect();
      }
    }).observe(document, { childList: true, subtree: true });
  }, theme ?? null);
  const page = await ctx.newPage();
  page.setDefaultTimeout(40000);
  const errors = [];
  page.on("pageerror", (e) => errors.push(String(e).slice(0, 200)));
  page.on("console", (m) => m.type() === "error" && errors.push(m.text().slice(0, 200)));
  return { ctx, page, errors };
}

// 1. No theme flash + correct logo
for (const [stored, scheme, expectDark] of [["light", "dark", false], ["dark", "light", true], [null, "dark", true], [null, "light", false]]) {
  const { ctx, page } = await newPage({ theme: stored ?? undefined, colorScheme: scheme });
  await page.goto(base + "/", { waitUntil: "load" });
  const first = await page.evaluate(() => window.__firstClass ?? "");
  const firstDark = /\bdark\b/.test(first);
  const logo = await page.evaluate(() =>
    [...document.querySelectorAll('header img[alt="GOGO Digital Labs"]')]
      .filter((i) => getComputedStyle(i).display !== "none")
      .map((i) => i.getAttribute("src"))
  );
  ok(`theme first paint stored=${stored} scheme=${scheme}`, firstDark === expectDark, `class="${first}"`);
  ok(`navbar logo stored=${stored} scheme=${scheme}`, logo.length === 1 && logo[0].includes(expectDark ? "on-dark" : "on-light"), JSON.stringify(logo));
  await ctx.close();
}

// 2. Desktop dropdown keyboard + scroll-spy + anchor offset
{
  const { ctx, page, errors } = await newPage({ theme: "light" });
  await page.goto(base + "/", { waitUntil: "load" });
  const trigger = page.locator("header nav button", { hasText: "What we do" });
  await trigger.focus();
  await page.keyboard.press("Enter");
  await page.waitForTimeout(250);
  const expanded = await trigger.getAttribute("aria-expanded");
  const focused1 = await page.evaluate(() => document.activeElement?.textContent?.trim().slice(0, 20));
  await page.keyboard.press("ArrowDown");
  await page.waitForTimeout(400);
  const focused2 = await page.evaluate(() => document.activeElement?.textContent?.trim().slice(0, 20));
  await page.keyboard.press("Escape");
  await page.waitForTimeout(250);
  const backOnTrigger = await trigger.evaluate((el) => el === document.activeElement);
  const closed = (await trigger.getAttribute("aria-expanded")) === "false";
  ok("dropdown opens with Enter, focus on first item", expanded === "true" && /Before and after/.test(focused1 ?? ""), `${expanded} ${focused1}`);
  ok("dropdown ArrowDown moves focus", /Our services/.test(focused2 ?? ""), focused2);
  ok("dropdown Escape closes and returns focus", backOnTrigger && closed);

  // Open with click, click outside closes
  await trigger.click();
  await page.mouse.click(700, 600);
  await page.waitForTimeout(250);
  ok("dropdown closes on outside click", (await trigger.getAttribute("aria-expanded")) === "false");

  // Scroll-spy
  await page.evaluate(() => document.getElementById("how-we-work").scrollIntoView({ behavior: "instant" }));
  await page.waitForTimeout(2000);
  const current = await page.evaluate(() => document.querySelector('header nav a[aria-current="location"]')?.textContent);
  ok("scroll-spy marks How we work", current === "How we work", String(current));

  // Anchor lands below the navbar
  await page.goto(base + "/#savings", { waitUntil: "load" });
  await page.waitForTimeout(6000); // software-rendered WebGL makes frames slow in headless runs
  const pos = await page.evaluate(() => {
    const top = document.getElementById("savings").getBoundingClientRect().top;
    const navBottom = document.querySelector("header > div").getBoundingClientRect().bottom;
    return { top, navBottom };
  });
  ok("/#savings lands below the navbar", pos.top >= pos.navBottom - 2 && pos.top < 200, JSON.stringify(pos));

  // Slider keyboard
  await page.evaluate(() => document.getElementById("before-after").scrollIntoView({ behavior: "instant" }));
  const slider = page.locator('[role="slider"]');
  await slider.focus();
  await page.keyboard.press("Home");
  await page.waitForTimeout(4000);
  const v0 = await slider.getAttribute("aria-valuenow");
  await page.keyboard.press("End");
  await page.waitForTimeout(4000);
  const v100 = await slider.getAttribute("aria-valuenow");
  ok("slider keyboard Home/End", v0 === "0" && v100 === "100", `${v0} ${v100}`);
  await page.screenshot({ path: path.join(outDir, "slider-end.png") });

  // GlowCursor mounted on desktop with motion allowed
  const cursor = await page.evaluate(() => document.querySelectorAll("div.fixed.inset-0.z-\\[45\\]").length);
  ok("cursor effect mounts on desktop", cursor === 1, String(cursor));
  ok("no console errors (desktop)", errors.length === 0, errors.join(" | "));
  await ctx.close();
}

// 3. Mobile: accordion, sticky bar, before/after switch, no cursor effect
{
  const { ctx, page, errors } = await newPage({ width: 390, height: 800, mobile: true, theme: "light" });
  await page.goto(base + "/", { waitUntil: "load" });
  await page.waitForTimeout(500);
  const cursor = await page.evaluate(() => document.querySelectorAll("div.fixed.inset-0.z-\\[45\\]").length);
  ok("cursor effect does not mount on touch", cursor === 0, String(cursor));
  ok("sticky bar hidden on the hero", (await page.locator('[role="region"][aria-label="Quick actions"]').count()) === 0);

  await page.getByRole("button", { name: "Open menu" }).click();
  await page.waitForTimeout(300);
  const firstGroupOpen = await page.locator("#mobile-nav button[aria-expanded]").first().getAttribute("aria-expanded");
  ok("mobile accordion: first group open", firstGroupOpen === "true");
  const rows = await page.locator("#mobile-nav a, #mobile-nav button").evaluateAll((els) =>
    els.filter((e) => e.offsetParent).map((e) => Math.round(e.getBoundingClientRect().height))
  );
  ok("mobile menu rows ≥ 44px", rows.every((h) => h >= 44), JSON.stringify(rows));
  await page.locator("#mobile-nav button", { hasText: "Results" }).click();
  await page.locator("#mobile-nav a", { hasText: "Savings calculator" }).click();
  await page.waitForTimeout(1500);
  const menuGone = (await page.locator("#mobile-nav").count()) === 0;
  const savingsTop = await page.evaluate(() => document.getElementById("savings").getBoundingClientRect().top);
  ok("mobile menu item closes menu and scrolls", menuGone && savingsTop < 160 && savingsTop > 40, `${menuGone} ${savingsTop}`);
  await page.waitForTimeout(400);
  ok("sticky bar shows after the hero", (await page.locator('[role="region"][aria-label="Quick actions"]').count()) === 1);

  // Sticky bar opens the modal; bar hides while it is open
  await page.locator('[role="region"][aria-label="Quick actions"] button').click();
  await page.waitForTimeout(400);
  const dialogOpen = (await page.getByRole("dialog").count()) === 1;
  const barHidden = (await page.locator('[role="region"][aria-label="Quick actions"]').count()) === 0;
  ok("sticky bar opens the free check; bar hides behind it", dialogOpen && barHidden, `${dialogOpen} ${barHidden}`);
  await page.keyboard.press("Escape");
  await page.waitForTimeout(300);

  // Before/after phone switch
  await page.evaluate(() => document.getElementById("ba-panel").scrollIntoView({ behavior: "instant" }));
  await page.locator("#ba-side-after").click();
  await page.waitForTimeout(400);
  const panelText = await page.locator("#ba-panel-mobile").innerText();
  ok("phone Before/After switch shows the After side", /With GOGO/.test(panelText));

  // The chaos-to-phone picture: "After" jumps there and pauses the loop
  const stage = page.locator("#ba-stage");
  await stage.scrollIntoViewIfNeeded();
  await stage.getByRole("button", { name: "After", exact: true }).click();
  await page.waitForTimeout(1200);
  const afterPressed = await stage.getByRole("button", { name: "After", exact: true }).getAttribute("aria-pressed");
  const playShown = (await stage.getByRole("button", { name: "Play the animation" }).count()) === 1;
  ok("animation: After button jumps to the phone and pauses", afterPressed === "true" && playShown, `${afterPressed} ${playShown}`);
  await stage.screenshot({ path: path.join(outDir, "chaos-after-mobile.png") });
  ok("no console errors (mobile)", errors.length === 0, errors.join(" | "));
  await ctx.close();
}

// 3b. Desktop: the animation loops on its own; why-us reasons; no Sinhala script on English pages
{
  const { ctx, page } = await newPage({ theme: "light" });
  await page.goto(base + "/", { waitUntil: "load" });
  const stage = page.locator("#ba-stage");
  await stage.scrollIntoViewIfNeeded();
  const after = stage.getByRole("button", { name: "After", exact: true });
  let looped = false;
  for (let i = 0; i < 20 && !looped; i++) {
    await page.waitForTimeout(500);
    looped = (await after.getAttribute("aria-pressed")) === "true";
  }
  ok("animation: plays to the phone screen without scrolling or clicks", looped);
  await stage.getByRole("button", { name: "Pause the animation" }).click();
  await page.waitForTimeout(300);
  const pausedAt = await after.getAttribute("aria-pressed");
  await page.waitForTimeout(4500);
  ok("animation: pause stops the loop", (await after.getAttribute("aria-pressed")) === pausedAt, pausedAt);

  const why = page.locator("#why-us");
  await why.scrollIntoViewIfNeeded();
  await why.getByRole("tab", { name: "Talk to the builders" }).click();
  await page.waitForTimeout(500);
  const whyText = await page.locator("#why-panel").innerText();
  ok("why us: picking a reason shows it", /Talk directly to the people doing the work/.test(whyText) && /Ask the builder directly/.test(whyText));
  await page.keyboard.press("ArrowDown");
  await page.waitForTimeout(400);
  ok("why us: arrow keys move between reasons", /not a fixed package/.test(await page.locator("#why-panel").innerText()));

  const sinhala = await page.evaluate(() => (document.body.innerText.match(/[඀-෿]+/g) ?? []).slice(0, 5));
  ok("English page shows no Sinhala script", sinhala.length === 0, sinhala.join(" "));
  ok("language switch reads EN / SI", (await page.locator('header [role="group"] a').allInnerTexts()).join("/") === "EN/SI");
  await ctx.close();
}

// 4. From /careers back to home sections
{
  const { ctx, page } = await newPage({ theme: "dark" });
  await page.goto(base + "/careers", { waitUntil: "load" });
  await page.locator("header nav a", { hasText: "Contact" }).click();
  await page.waitForURL(/\/#free-check$/);
  await page.waitForTimeout(6000);
  const top = await page.evaluate(() => document.getElementById("free-check")?.getBoundingClientRect().top);
  ok("Contact from /careers lands on #free-check", typeof top === "number" && top < 200 && top > 40, String(top));
  // Careers page apply links
  await page.goto(base + "/careers", { waitUntil: "load" });
  const mailto = await page.locator('a[href^="mailto:"]').first().getAttribute("href");
  ok("careers mailto has subject", /subject=Application/.test(mailto ?? ""), mailto);
  ok("careers shows empty state, no fake roles", (await page.getByText("We don't have open roles right now").count()) === 1);
  await ctx.close();
}

// 5. Reduced motion: final states, nothing moving on its own
{
  const { ctx, page } = await newPage({ theme: "light", reducedMotion: "reduce" });
  await page.goto(base + "/", { waitUntil: "load" });
  await page.waitForTimeout(300);
  const h1 = await page.evaluate(() => getComputedStyle(document.querySelector("h1")).opacity);
  const cursor = await page.evaluate(() => document.querySelectorAll("div.fixed.inset-0.z-\\[45\\]").length);
  await page.evaluate(() => document.getElementById("before-after").scrollIntoView({ behavior: "instant" }));
  await page.waitForTimeout(300);
  await page.locator("#ba-stage").screenshot({ path: path.join(outDir, "chaos-reduced.png") });
  const stageAfter = await page.locator("#ba-stage").getByRole("button", { name: "After", exact: true }).getAttribute("aria-pressed");
  const pauseCount = await page.locator("#ba-stage").getByRole("button", { name: /animation/ }).count();
  ok("reduced motion: animation shows the finished phone, no play/pause", stageAfter === "true" && pauseCount === 0, `${stageAfter} ${pauseCount}`);
  await page.evaluate(() => document.getElementById("morning-message").scrollIntoView({ behavior: "instant" }));
  const briefing = await page.locator("#morning-message").innerText();
  ok("reduced motion: hero text visible at once", Number(h1) > 0.99, h1);
  ok("reduced motion: no cursor effect", cursor === 0, String(cursor));
  ok("reduced motion: morning message shown in full", /Have a good day/.test(briefing));
  // Mascot should not be bobbing: two reads of its transform should match
  const t1 = await page.evaluate(() => getComputedStyle(document.querySelector("#top button[aria-label] ")?.parentElement).transform);
  await page.waitForTimeout(700);
  const t2 = await page.evaluate(() => getComputedStyle(document.querySelector("#top button[aria-label] ")?.parentElement).transform);
  ok("reduced motion: hero mascot still", t1 === t2, `${t1} vs ${t2}`);
  await ctx.close();
}

// 6. Free check from the hero, dark mode
{
  const { ctx, page } = await newPage({ theme: "dark" });
  await page.goto(base + "/", { waitUntil: "load" });
  await page.locator("#top").getByRole("button", { name: "Get a free business check" }).click();
  await page.waitForTimeout(400);
  const bg = await page.getByRole("dialog").evaluate((el) => getComputedStyle(el).backgroundColor);
  ok("hero opens the free check in dark theme", bg === "rgb(20, 20, 30)", bg);
  await ctx.close();
}

await browser.close();
console.log(JSON.stringify(results, null, 1));
