import { chromium } from "playwright-core";

const routes = process.argv[2]?.split(",") ?? [""];
const outDir = "/tmp/claude-0/-home-user-strada-claude/0c3b0341-fcee-5678-a99a-9e79f6d69aaa/scratchpad/shots";
const wait = Number(process.argv[3] ?? 1100);

const browser = await chromium.launch({ executablePath: "/opt/pw-browsers/chromium" });
const page = await browser.newPage({
  viewport: { width: 390, height: 844 },
  deviceScaleFactor: 2,
});

import { mkdirSync } from "node:fs";
mkdirSync(outDir, { recursive: true });

for (const r of routes) {
  const name = r === "" ? "home" : r.replace(/[/#]/g, "_").replace(/^_+/, "");
  await page.goto(`http://localhost:5173/#/${r}`, { waitUntil: "networkidle" });
  await page.waitForTimeout(wait);
  await page.screenshot({ path: `${outDir}/${name}.png` });
  console.log("shot", name);
}
await browser.close();
