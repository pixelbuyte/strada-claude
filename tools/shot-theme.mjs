import { chromium } from "playwright-core";
import { mkdirSync } from "node:fs";

const theme = process.argv[2] ?? "dark";
const routes = (process.argv[3] ?? ",progress,walk/results,explore,settings,dna,friends").split(",");
const outDir = `/tmp/claude-0/-home-user-strada-claude/0c3b0341-fcee-5678-a99a-9e79f6d69aaa/scratchpad/shots/${theme}`;
mkdirSync(outDir, { recursive: true });

const browser = await chromium.launch({ executablePath: "/opt/pw-browsers/chromium" });
const page = await browser.newPage({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2 });
await page.addInitScript((t) => {
  const cur = JSON.parse(localStorage.getItem("walkdna.v1") || "{}");
  cur.theme = t;
  cur.onboarded = true;
  localStorage.setItem("walkdna.v1", JSON.stringify(cur));
}, theme);

for (const r of routes) {
  const name = r === "" ? "home" : r.replace(/[/#]/g, "_");
  await page.goto(`http://localhost:5173/#/${r}`, { waitUntil: "networkidle" });
  await page.waitForTimeout(1200);
  await page.screenshot({ path: `${outDir}/${name}.png` });
  console.log("shot", theme, name);
}
await browser.close();
