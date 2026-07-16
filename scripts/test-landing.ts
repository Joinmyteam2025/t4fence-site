import type { Browser } from "playwright";
import { chromium } from "playwright";
import { mkdir } from "node:fs/promises";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const screenshotsDir = join(__dirname, "..", "screenshots");

async function main() {
  await mkdir(screenshotsDir, { recursive: true });

  const appUrl = process.env.APP_URL || "http://localhost:4173";
  console.log(`Connecting to ${appUrl}`);

  const browser: Browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });

  await page.goto(appUrl);
  await page.waitForTimeout(2500);

  // Full page screenshot
  await page.screenshot({ path: join(screenshotsDir, "landing-full.png"), fullPage: true });
  console.log("✅ Full page screenshot taken");

  // Hero section only
  await page.goto(appUrl);
  await page.waitForTimeout(1500);
  await page.screenshot({ path: join(screenshotsDir, "landing-hero.png") });
  console.log("✅ Hero screenshot taken");

  // Scroll to services
  await page.evaluate(() => document.getElementById("services")?.scrollIntoView());
  await page.waitForTimeout(500);
  await page.screenshot({ path: join(screenshotsDir, "landing-services.png") });
  console.log("✅ Services screenshot taken");

  // Scroll to contact form
  await page.evaluate(() => document.getElementById("contact")?.scrollIntoView());
  await page.waitForTimeout(500);
  await page.screenshot({ path: join(screenshotsDir, "landing-contact.png") });
  console.log("✅ Contact form screenshot taken");

  await browser.close();
  console.log("✅ All done");
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
