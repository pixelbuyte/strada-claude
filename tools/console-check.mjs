import { chromium } from "playwright-core";
const routes = ["", "explore", "walk", "walk/results", "live", "recap", "progress", "friends", "dna", "route/greenline-park", "settings", "premium", "states", "onboarding"];
const browser = await chromium.launch({ executablePath: "/opt/pw-browsers/chromium" });
const page = await browser.newPage({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2 });
const errors = [];
page.on("console", (m) => { if (m.type() === "error") errors.push(`[${m.location().url.split("/").pop()}] ${m.text()}`); });
page.on("pageerror", (e) => errors.push(`PAGEERROR ${e.message}`));
for (const r of routes) {
  await page.goto(`http://localhost:5173/#/${r}`, { waitUntil: "networkidle" });
  await page.waitForTimeout(700);
}
await browser.close();
if (errors.length) { console.log("ERRORS:\n" + errors.join("\n")); process.exit(1); }
console.log("No console errors across", routes.length, "routes");
