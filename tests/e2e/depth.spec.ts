import { expect, test } from "@playwright/test";

test("project cards stay flat and keep their links", async ({ page }) => {
    await page.goto("/");
    await expect(page.locator(".depth-scene, .hero-depth, .depth-hint")).toHaveCount(0);
    await expect(page.locator(".showcase-card")).toBeVisible();
    const link = page.locator(".showcase-card").getByRole("link", { name: /Financial RAG API/ });
    await link.focus();
    await expect(link).toBeFocused();
    await page.keyboard.press("Enter");
    await expect(page).toHaveURL("/projects/financial-rag/");
    await page.goto("/");
    await page.locator(".project-card").first().getByRole("link", { name: "Read case study" }).click();
    await expect(page).toHaveURL("/projects/financial-rag/");
});

test("home layout stays within the viewport on narrow and tablet widths", async ({ page }, testInfo) => {
    for (const width of [320, 768, 1024]) {
        await page.setViewportSize({ width, height: 900 });
        await page.goto("/es/");
        await expect(page.getByRole("heading", { level: 1 })).toHaveText("Software Engineer.");
        expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
        await page.screenshot({ path: testInfo.outputPath(`home-${width}px.png`) });
    }
});

test("project cards remain navigable without JavaScript", async ({ browser }) => {
    const context = await browser.newContext({ javaScriptEnabled: false });
    const page = await context.newPage();
    await page.goto("http://127.0.0.1:3210/");
    const card = page.locator(".project-card").first();
    await card.getByRole("link", { name: "Read case study" }).click();
    await expect(page).toHaveURL("http://127.0.0.1:3210/projects/financial-rag/");
    await expect(page.locator("#problem")).toBeVisible();
    await context.close();
});
