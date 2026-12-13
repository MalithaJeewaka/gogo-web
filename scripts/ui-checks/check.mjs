// Usage: node check.mjs <baseUrl> <outDir> [pages=/,/si] [widths=360,390,820,1024,1440] [themes=light,dark] [--shots]
import { chromium } from "playwright";
import fs from "node:fs";
import path from "node:path";

const [baseUrl, outDir, pagesArg = "/,/si", widthsArg = "360,390,820,1024,1440", themesArg = "light,dark"] =
  process.argv.slice(2);
const shots = process.argv.includes("--shots");
const pages = pagesArg.split(",");
const widths = widthsArg.split(",").map(Number);
const themes = themesArg.split(",");
fs.mkdirSync(outDir, { recursive: true });

const BANNED = ["Leadership", "Co-founder", "000 0000", "hello@gogodigitallabs.com", "Book a Demo", "Book a Free"];

const browser = await chromium.launch();
const report = {};
const idsByPage = {};
const anchorsByPage = {};

for (const pagePath of pages) {
  for (const theme of themes) {
    for (const width of widths) {
      const key = `${pagePath} ${theme} ${width}`;
      const ctx = await browser.newContext({
        viewport: { width, height: width < 800 ? 800 : 900 },
        deviceScaleFactor: 1,
        hasTouch: width < 1024,
        isMobile: width < 820,
      });
      await ctx.addInitScript((t) => {
        try { localStorage.setItem("gogo-theme", t); } catch {}
      }, theme);
      const page = await ctx.newPage();
      const errors = [];
      page.on("console", (m) => { if (m.type() === "error") errors.push(m.text().slice(0, 200)); });
      page.on("pageerror", (e) => errors.push("pageerror: " + String(e).slice(0, 200)));
      await page.goto(baseUrl + pagePath, { waitUntil: "load" });
      await page.waitForTimeout(700);
      // Scroll through so in-view effects settle
      const h = await page.evaluate(() => document.documentElement.scrollHeight);
      for (let y = 0; y < h; y += 800) { await page.evaluate((yy) => window.scrollTo({ top: yy, behavior: "instant" }), y); await page.waitForTimeout(40); }
      await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
      await page.waitForTimeout(300);

      const result = await page.evaluate((banned) => {
        const doc = document.documentElement;
        const out = { overflowX: doc.scrollWidth - doc.clientWidth, smallText: [], smallTargets: [], contrast: [], banned: [], hiddenLinks: [], anchors: [], ids: [] };
        const visible = (el) => {
          const r = el.getBoundingClientRect();
          const cs = getComputedStyle(el);
          return r.width > 0 && r.height > 0 && cs.visibility !== "hidden" && cs.display !== "none" && Number(cs.opacity) > 0.05;
        };
        const parse = (c) => { const m = c.match(/rgba?\(([^)]+)\)/); if (!m) return null; const p = m[1].split(/[ ,/]+/).filter(Boolean).map(Number); return { r: p[0], g: p[1], b: p[2], a: p[3] ?? 1 }; };
        const lum = ({ r, g, b }) => { const f = (v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; }; return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b); };
        const blend = (top, bottom) => ({ r: top.r * top.a + bottom.r * (1 - top.a), g: top.g * top.a + bottom.g * (1 - top.a), b: top.b * top.a + bottom.b * (1 - top.a), a: 1 });
        const bgOf = (el) => {
          const layers = []; let n = el; let hasImage = false;
          while (n && n.nodeType === 1) {
            const cs = getComputedStyle(n);
            if (cs.backgroundImage && cs.backgroundImage !== "none" && !cs.backgroundImage.includes("url(")) hasImage = true;
            const c = parse(cs.backgroundColor);
            if (c && c.a > 0) { layers.push(c); if (c.a >= 0.99) break; }
            n = n.parentElement;
          }
          let base = { r: 255, g: 255, b: 255, a: 1 };
          if (document.documentElement.classList.contains("dark")) base = { r: 6, g: 6, b: 9, a: 1 };
          let col = base;
          for (let i = layers.length - 1; i >= 0; i--) col = blend(layers[i], col);
          return { col, hasImage };
        };
        const all = document.querySelectorAll("body *");
        for (const el of all) {
          if (el.closest("[aria-hidden='true'], svg, script, style, noscript")) continue;
          const direct = [...el.childNodes].some((c) => c.nodeType === 3 && c.textContent.trim().length > 0);
          if (direct && visible(el)) {
            const cs = getComputedStyle(el);
            const size = parseFloat(cs.fontSize);
            const text = el.textContent.trim().slice(0, 50);
            if (size < 12) out.smallText.push(`${size}px "${text}"`);
            const fg = parse(cs.color);
            if (fg) {
              const { col, hasImage } = bgOf(el);
              const fgc = fg.a < 1 ? blend(fg, col) : fg;
              const L1 = lum(fgc), L2 = lum(col);
              const ratio = (Math.max(L1, L2) + 0.05) / (Math.min(L1, L2) + 0.05);
              const bold = Number(cs.fontWeight) >= 700;
              const large = size >= 24 || (bold && size >= 18.66);
              const need = large ? 3 : 4.5;
              if (ratio < need) out.contrast.push(`${ratio.toFixed(2)}<${need} ${size}px ${cs.color} on rgb(${col.r|0},${col.g|0},${col.b|0})${hasImage ? " [bg-image]" : ""} "${text}"`);
            }
            for (const b of banned) if (el.textContent.includes(b) && direct) out.banned.push(`${b}: "${text}"`);
          }
        }
        for (const el of document.querySelectorAll("a[href], button, input, select, textarea, [role=button], [role=slider], [role=tab]")) {
          if (!visible(el)) continue;
          if (el.matches("input[type=radio].sr-only, .sr-only")) continue;
          const r = el.getBoundingClientRect();
          if (r.width < 24 || r.height < 24) out.smallTargets.push(`${Math.round(r.width)}x${Math.round(r.height)} <${el.tagName.toLowerCase()}> "${(el.textContent || el.getAttribute("aria-label") || "").trim().slice(0, 40)}"`);
        }
        for (const a of document.querySelectorAll("a[href]")) {
          const href = a.getAttribute("href");
          if (/^\/(si\/)?(products|industries)\//.test(href)) out.hiddenLinks.push(href);
          if (href.includes("#")) out.anchors.push(href);
        }
        out.ids = [...document.querySelectorAll("[id]")].map((e) => e.id);
        return out;
      }, BANNED);

      result.errors = errors;
      idsByPage[pagePath] = result.ids;
      anchorsByPage[pagePath] = [...new Set([...(anchorsByPage[pagePath] || []), ...result.anchors])];
      delete result.ids; delete result.anchors;
      // de-duplicate lists
      for (const k of ["smallText", "smallTargets", "contrast", "banned", "hiddenLinks"]) result[k] = [...new Set(result[k])];
      report[key] = result;

      if (shots) {
        const file = path.join(outDir, `${pagePath.replace(/\//g, "_") || "_"}-${theme}-${width}.png`);
        try { await page.screenshot({ path: file, fullPage: true, timeout: 90000 }); } catch (e) { result.errors.push("screenshot failed: " + String(e).slice(0, 80)); }
      }
      await ctx.close();
    }
  }
}

// Anchor resolution: "#x" on the same page, "/#x" on "/", "/si#x" on "/si"
const anchorProblems = [];
for (const [pagePath, hrefs] of Object.entries(anchorsByPage)) {
  for (const href of hrefs) {
    const [p, id] = href.split("#");
    if (!id) continue;
    const target = p === "" ? pagePath : p;
    const ids = idsByPage[target];
    if (!ids) { anchorProblems.push(`${pagePath}: ${href} -> page ${target} not checked`); continue; }
    if (!ids.includes(id)) anchorProblems.push(`${pagePath}: ${href} -> missing id "${id}" on ${target}`);
  }
}

// Hidden routes must 404
const statuses = {};
for (const url of ["/products/pos-retail-management", "/industries/retail", "/products/__hidden__", "/si/products/x", "/does-not-exist", "/solutions"]) {
  const res = await fetch(baseUrl + url, { redirect: "manual" });
  statuses[url] = res.status;
}

await browser.close();

const summary = { anchorProblems, statuses, pages: {} };
for (const [k, r] of Object.entries(report)) {
  summary.pages[k] = {
    overflowX: r.overflowX,
    smallText: r.smallText.length, smallTargets: r.smallTargets.length, contrast: r.contrast.length,
    banned: r.banned, hiddenLinks: r.hiddenLinks, errors: r.errors,
  };
}
fs.writeFileSync(path.join(outDir, "report.json"), JSON.stringify(report, null, 2));
console.log(JSON.stringify(summary, null, 1));
