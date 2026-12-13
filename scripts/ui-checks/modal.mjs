// Usage: node modal.mjs <baseUrl> <outDir>
import { chromium } from "playwright";
import fs from "node:fs";
import path from "node:path";

const [baseUrl, outDir] = process.argv.slice(2);
fs.mkdirSync(outDir, { recursive: true });
const browser = await chromium.launch();
const results = [];

async function run({ theme, width, opener }) {
  const ctx = await browser.newContext({ viewport: { width, height: width < 800 ? 780 : 900 }, hasTouch: width < 1024, isMobile: width < 820 });
  await ctx.addInitScript((t) => localStorage.setItem("gogo-theme", t), theme);
  const page = await ctx.newPage();
  page.setDefaultTimeout(60000);
  const errors = [];
  page.on("pageerror", (e) => errors.push(String(e)));
  page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
  await page.goto(baseUrl + "/", { waitUntil: "load" });
  await page.waitForTimeout(500);

  let openerLocator;
  if (opener === "navbar") openerLocator = page.locator("header button", { hasText: "Free business check" }).first();
  if (opener === "mobile-menu") {
    await page.getByRole("button", { name: "Open menu" }).click();
    openerLocator = page.locator("#mobile-nav button", { hasText: "Free business check" });
  }
  if (opener === "final-cta") openerLocator = page.getByRole("button", { name: "Get a free business check" }).last();
  if (opener === "footer") openerLocator = page.locator("footer button", { hasText: "Free business check" });
  if (opener === "final-cta" || opener === "footer") await openerLocator.scrollIntoViewIfNeeded();
  await openerLocator.focus();
  await openerLocator.click();
  const dialog = page.getByRole("dialog");
  await dialog.waitFor();
  await page.waitForTimeout(300);

  const r = { theme, width, opener, errors };
  r.dialogBg = await dialog.evaluate((el) => getComputedStyle(el).backgroundColor);
  r.focusedId = await page.evaluate(() => document.activeElement?.id);
  r.inputs = await dialog.locator("input:not([type=checkbox])").evaluateAll((els) =>
    els.map((el) => ({ id: el.id, size: getComputedStyle(el).fontSize, type: el.type, ac: el.autocomplete, im: el.inputMode, label: !!document.querySelector(`label[for="${el.id}"]`) }))
  );
  const box = await dialog.boundingBox();
  const vp = page.viewportSize();
  r.sheet = { bottomGap: Math.round(vp.height - (box.y + box.height)), width: Math.round(box.width), vpWidth: vp.width };
  const submit = dialog.getByRole("button", { name: "Request my free check" });
  const sb = await submit.boundingBox();
  r.submitVisible = sb && sb.y + sb.height <= vp.height && sb.y >= 0;
  await page.screenshot({ path: path.join(outDir, `modal-${theme}-${width}-${opener}.png`) });

  // Empty submit -> errors next to fields
  await submit.click();
  await page.waitForTimeout(200);
  r.fieldErrors = await dialog.locator("[id$='-error']").allTextContents();
  r.focusAfterInvalid = await page.evaluate(() => document.activeElement?.id);
  r.ariaInvalid = await dialog.locator("[aria-invalid=true]").count();
  await page.screenshot({ path: path.join(outDir, `modal-${theme}-${width}-${opener}-errors.png`) });

  // Theme toggle while open shouldn't be possible behind the modal, so toggle via class and re-read
  await page.evaluate(() => document.documentElement.classList.toggle("dark"));
  r.dialogBgToggled = await dialog.evaluate((el) => getComputedStyle(el).backgroundColor);
  await page.evaluate(() => document.documentElement.classList.toggle("dark"));

  // Escape closes, focus returns to opener (unless opener was inside the mobile menu, which closes)
  await page.keyboard.press("Escape");
  await page.waitForTimeout(300);
  r.closed = (await page.getByRole("dialog").count()) === 0;
  r.focusReturned = await openerLocator.evaluate((el) => el === document.activeElement).catch(() => "opener gone");
  results.push(r);
  await ctx.close();
}

await run({ theme: "light", width: 1440, opener: "navbar" });
await run({ theme: "dark", width: 1440, opener: "navbar" });
await run({ theme: "light", width: 390, opener: "mobile-menu" });
await run({ theme: "dark", width: 390, opener: "final-cta" });
await run({ theme: "light", width: 1024, opener: "footer" });

// One real submit, capturing the request body and the success message
{
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 } });
  const page = await ctx.newPage();
  page.setDefaultTimeout(60000);
  await page.goto(baseUrl + "/", { waitUntil: "load" });
  await page.locator("header button", { hasText: "Free business check" }).first().click();
  const dialog = page.getByRole("dialog");
  await dialog.getByLabel("Your name").fill("Test Owner");
  await dialog.getByLabel("Country code").selectOption("AU");
  await dialog.getByLabel("Phone or WhatsApp number").fill("0412 345 678");
  await dialog.getByLabel("Company or business name").fill("Test Company");
  await dialog.getByText("Increase digital presence").click();
  await dialog.getByText("AI and automation").click();
  const reqPromise = page.waitForRequest((req) => req.url().includes("/api/assessment"));
  const resPromise = page.waitForResponse((res) => res.url().includes("/api/assessment"));
  await dialog.getByRole("button", { name: "Request my free check" }).click();
  const req = await reqPromise;
  const res = await resPromise;
  await page.waitForTimeout(300);
  const body = JSON.parse(req.postData());
  results.push({
    submit: { body, status: res.status(), response: await res.json(), success: await dialog.innerText() },
    submitOk:
      res.status() === 201 &&
      body.contactNumber === "+61 412 345 678" &&
      body.country === "AU" &&
      JSON.stringify(body.needs) === JSON.stringify(["presence", "ai"]),
  });
  await page.screenshot({ path: path.join(outDir, "modal-success.png") });
  await ctx.close();
}

await browser.close();
console.log(JSON.stringify(results, null, 1));
