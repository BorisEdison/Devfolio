import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";

const wcagTags = ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"];

test.use({ reducedMotion: "reduce" });

for (const theme of ["dark", "light"]) {
  for (const path of ["/", "/404"]) {
    test(`${path} has no WCAG 2.2 AA violations in the ${theme} theme`, async ({ page }) => {
      await page.addInitScript((saved) => {
        localStorage.setItem("theme", saved);
      }, theme);
      await page.goto(path);
      await expect(page.locator("html")).toHaveAttribute("data-theme", theme);
      const results = await new AxeBuilder({ page }).withTags(wcagTags).analyze();
      expect(results.violations).toEqual([]);
    });
  }
}

test("resume details open and still pass the checks", async ({ page }) => {
  await page.goto("/");
  const disclosures = page.locator("#resume details");
  const count = await disclosures.count();
  expect(count).toBeGreaterThan(0);
  for (let index = 0; index < count; index++) {
    await disclosures.nth(index).locator("summary").click();
    await expect(disclosures.nth(index)).toHaveAttribute("open", "");
  }
  const results = await new AxeBuilder({ page }).include("#resume").withTags(wcagTags).analyze();
  expect(results.violations).toEqual([]);
});

test("the page never scrolls sideways", async ({ page }) => {
  for (const width of [280, 320, 375, 414, 768, 1024, 1280, 1440]) {
    await page.setViewportSize({ width, height: 800 });
    await page.goto("/");
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
    );
    expect(overflow, `sideways overflow at ${String(width)}px`).toBe(0);
  }
});

test("the skip link is the first stop and moves focus to the main content", async ({
  page,
  isMobile,
}) => {
  test.skip(isMobile, "keyboard only");
  await page.goto("/");
  await page.keyboard.press("Tab");
  await expect(page.getByRole("link", { name: "Skip to content" })).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page.locator("main")).toBeFocused();
});

test("the page reads in order: one h1, then a heading per section", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator("h1")).toHaveCount(1);
  const sectionHeadings = await page.locator("main h2").allTextContents();
  expect(sectionHeadings.map((text) => text.trim())).toEqual([
    "About",
    "Technical Skills",
    "Resume",
    "Projects",
    "Contact",
  ]);
});

test("the phone menu opens, closes with Escape and gives focus back", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  const menuButton = page.getByRole("button", { name: "Menu" });
  const aboutLink = page.getByRole("navigation", { name: "Main" }).getByRole("link", {
    name: "About",
  });
  await expect(aboutLink).toBeHidden();
  await menuButton.click();
  await expect(menuButton).toHaveAttribute("aria-expanded", "true");
  await expect(aboutLink).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(menuButton).toHaveAttribute("aria-expanded", "false");
  await expect(menuButton).toBeFocused();
  await expect(aboutLink).toBeHidden();
});

test("choosing a menu link closes the phone menu", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  const menuButton = page.getByRole("button", { name: "Menu" });
  await menuButton.click();
  await page
    .getByRole("navigation", { name: "Main" })
    .getByRole("link", { name: "Resume" })
    .click();
  await expect(menuButton).toHaveAttribute("aria-expanded", "false");
  await expect(page).toHaveURL(/#resume$/);
});

test("the theme button switches themes and remembers the choice", async ({ page }) => {
  await page.goto("/");
  const toggle = page.getByRole("button", { name: "Switch to light theme" });
  await toggle.click();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
  await page.reload();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
  await expect(page.getByRole("button", { name: "Switch to dark theme" })).toBeVisible();
});

test("without JavaScript every section link is still reachable", async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  const page = await context.newPage();
  await page.goto("/");
  const nav = page.getByRole("navigation", { name: "Main" });
  for (const name of ["Home", "About", "Technical Skills", "Resume", "Projects", "Contact"]) {
    await expect(nav.getByRole("link", { name, exact: true })).toBeVisible();
  }
  await expect(page.locator("[data-menu-button]")).toBeHidden();
  await expect(page.locator("[data-theme-toggle]")).toBeHidden();
  await context.close();
});

test("decorative images are hidden and project images are described", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator("#home img")).toHaveCount(3);
  for (const image of await page.locator("#home img").all()) {
    await expect(image).toHaveAttribute("alt", "");
  }
  for (const image of await page.locator("#projects img").all()) {
    await expect(image).toHaveAttribute("alt", /\w{3,}/);
  }
});

async function setBrowserTextSize(page: Page, size: number): Promise<void> {
  const session = await page.context().newCDPSession(page);
  await session.send("Page.enable");
  await session.send("Page.setFontSizes", { fontSizes: { standard: size } });
}

for (const textSize of [16, 20]) {
  test(`the hero text never runs into the navbar or the illustration at ${String(textSize)}px text`, async ({
    page,
  }) => {
    await setBrowserTextSize(page, textSize);
    for (const [width, height] of [
      [320, 568],
      [390, 844],
      [820, 1180],
      [1000, 700],
      [1024, 600],
      [1440, 900],
      [1920, 1080],
    ]) {
      await page.setViewportSize({ width, height });
      await page.goto("/");
      const gaps = await page.evaluate(() => {
        const box = (selector: string) =>
          document.querySelector(selector)?.getBoundingClientRect() ?? new DOMRect();
        const headline = box(".headline");
        return {
          belowNavbar: box(".name").top - box(".navbar").bottom,
          aboveImage: box(".main-img").top - headline.bottom,
        };
      });
      expect(
        gaps.belowNavbar,
        `name under the navbar at ${String(width)}x${String(height)}`,
      ).toBeGreaterThanOrEqual(0);
      expect(
        gaps.aboveImage,
        `headline over the image at ${String(width)}x${String(height)}`,
      ).toBeGreaterThanOrEqual(0);
    }
  });
}

test("the logo stays inside the navbar before and after scrolling", async ({ page }) => {
  await setBrowserTextSize(page, 20);
  await page.goto("/");
  for (const scrolled of [false, true]) {
    if (scrolled) {
      await page.mouse.wheel(0, 900);
      await expect(page.locator(".navbar")).toHaveClass(/is-scrolled/);
    }
    const fit = await page.evaluate(() => {
      const navbar = document.querySelector(".navbar")?.getBoundingClientRect() ?? new DOMRect();
      const logo = document.querySelector(".logo-mark")?.getBoundingClientRect() ?? new DOMRect();
      return { top: logo.top - navbar.top, bottom: navbar.bottom - logo.bottom };
    });
    expect(fit.top).toBeGreaterThanOrEqual(4);
    expect(fit.bottom).toBeGreaterThanOrEqual(4);
  }
});

test("tabbing through the page shows every stop and then leaves the page", async ({
  page,
  isMobile,
}) => {
  test.skip(isMobile, "keyboard only");
  await page.goto("/");
  const seen: string[] = [];
  for (let step = 0; step < 60; step++) {
    await page.keyboard.press("Tab");
    const stop = await page.evaluate(async () => {
      const element = document.activeElement;
      if (!element || element === document.body) {
        return null;
      }
      element.scrollIntoView({ block: "nearest" });
      await new Promise((resolve) => setTimeout(resolve, 50));
      const rect = element.getBoundingClientRect();
      const style = getComputedStyle(element);
      const onTop = document.elementFromPoint(
        rect.left + rect.width / 2,
        rect.top + rect.height / 2,
      );
      return {
        id: `${element.tagName} ${element.textContent?.trim() ?? ""} ${String(Math.round(rect.top + scrollY))}`,
        ring: style.outlineStyle !== "none",
        visible: rect.width > 0 && rect.height > 0 && style.visibility !== "hidden",
        uncovered:
          !!onTop && (element === onTop || element.contains(onTop) || onTop.contains(element)),
      };
    });
    if (!stop) {
      break;
    }
    expect(seen, "focus came back around without leaving the page").not.toContain(stop.id);
    seen.push(stop.id);
    expect(stop.ring, `focus ring on ${stop.id}`).toBe(true);
    expect(stop.visible, `visible ${stop.id}`).toBe(true);
    expect(stop.uncovered, `nothing covers ${stop.id}`).toBe(true);
  }
  expect(seen.length).toBeGreaterThan(15);
  expect(seen.length).toBeLessThan(60);
});

test("the phone menu closes when focus moves past it", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  const menuButton = page.getByRole("button", { name: "Menu" });
  await menuButton.click();
  await page.getByRole("link", { name: "Fork this site on GitHub" }).focus();
  await page.keyboard.press("Tab");
  await expect(menuButton).toHaveAttribute("aria-expanded", "false");
});
