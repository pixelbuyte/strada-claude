import { chromium } from "playwright-core";
const outDir = "/tmp/claude-0/-home-user-strada-claude/0c3b0341-fcee-5678-a99a-9e79f6d69aaa/scratchpad/shots";
const browser = await chromium.launch({ executablePath: "/opt/pw-browsers/chromium" });
const page = await browser.newPage({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2 });

await page.goto("http://localhost:5173/#/onboarding", { waitUntil: "networkidle" });
await page.waitForTimeout(1200);
await page.screenshot({ path: `${outDir}/ob0-welcome.png` });

await page.getByText("Build my Walk DNA").click();
await page.waitForTimeout(700);
await page.screenshot({ path: `${outDir}/ob1-basics.png` });

// step 2 movement
await page.getByText("Continue", { exact: true }).click();
await page.waitForTimeout(600);
await page.screenshot({ path: `${outDir}/ob2-movement.png` });

// pick movement answers
for (const t of ["Balanced stride", "Somewhat active", "Comfortable for 20–30 minutes"]) {
  await page.getByText(t, { exact: true }).click();
  await page.waitForTimeout(120);
}
await page.getByText("Continue", { exact: true }).click();
await page.waitForTimeout(500);
await page.screenshot({ path: `${outDir}/ob3-goals.png` });

// pick goals
for (const t of ["Consistency", "Stress relief"]) {
  await page.getByText(t, { exact: true }).click();
  await page.waitForTimeout(120);
}
await page.getByText("Continue", { exact: true }).click();
await page.waitForTimeout(500);
await page.screenshot({ path: `${outDir}/ob4-prefs.png` });

await page.getByText("Continue", { exact: true }).click();
await page.waitForTimeout(500);
await page.screenshot({ path: `${outDir}/ob5-time.png` });

await page.getByText("Continue", { exact: true }).click();
await page.waitForTimeout(500);
await page.getByText("Sometimes with friends", { exact: true }).click();
await page.waitForTimeout(200);
await page.getByText("Continue", { exact: true }).click();
await page.waitForTimeout(500);
await page.screenshot({ path: `${outDir}/ob7-perms.png` });

// allow a couple
const allow = page.getByText("Allow", { exact: true });
await allow.first().click();
await page.waitForTimeout(200);
await page.screenshot({ path: `${outDir}/ob7b-perms.png` });

await page.getByText("See my Walk DNA").click();
await page.waitForTimeout(700);
await page.screenshot({ path: `${outDir}/ob8-result.png` });

console.log("onboarding shots done");
await browser.close();
