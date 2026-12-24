import { chromium } from "playwright-core";
import { scope, digest, verify } from "../tools/coverage.mjs";
import { readFileSync, writeFileSync } from "node:fs";
import assert from "node:assert/strict";
const hosts = new Set(["barros-remote-gateway", "barros-lex-4i"]);
const results = [];
const browser = await chromium.launch({ channel: "chrome" });
try {
  for (const s of scope.surfaces)
    for (const width of scope.widths) {
      assert(hosts.has(s.site));
      const origin = "https://" + s.site + ".netlify.app";
      const mobile = width < 500;
      const page = await browser.newPage({
        viewport: { width, height: 900 },
        hasTouch: mobile,
        serviceWorkers: "block",
      });
      let external = 0;
      await page.route("**/*", (route) => {
        const u = new URL(route.request().url());
        if (u.origin === origin && route.request().method() === "GET")
          return route.continue();
        external++;
        return route.abort();
      });
      await page.goto(
        origin + "/?workspace=stale#workspace=https%3A%2F%2Fobsolete.example",
      );
      if (s.enter)
        await page.getByRole("button", { name: s.enter, exact: true }).click();
      const b = page.locator(".workspace-link button");
      await b.waitFor({ state: "visible" });
      if (s.enter)
        await page
          .locator("input[type=file]")
          .first()
          .waitFor({ state: "attached" });
      const lines = (await page.locator("body").innerText())
        .split("\n")
        .map((x) => x.trim().toLowerCase());
      for (const l of [s.identity, s.landmark])
        assert(lines.includes(l.toLowerCase()), s.id + " missing " + l);
      assert.match(await b.innerText(), /access private workspace/i);
      await b.scrollIntoViewIfNeeded();
      const facts = await b.evaluate((e) => {
        const [r, g, b] = getComputedStyle(e).color.match(/\d+/g).map(Number);
        e.click();
        e.focus();
        return {
          visible:
            !!e.getClientRects().length && getComputedStyle(e).opacity !== "0",
          disabled: e.matches("button:disabled"),
          gray: Math.max(r, g, b) - Math.min(r, g, b) < 15,
          noDestination: !document.querySelector(
            ".workspace-link a,.workspace-link input,meta[name=workspace-pin],.workspace-link [href],.workspace-link [formaction]",
          ),
          fragmentCleared: !location.hash && !location.search,
          inert: e !== document.activeElement,
        };
      });
      await page.keyboard.press("Enter");
      const box = await b.boundingBox(),
        xy = [box.x + box.width / 2, box.y + box.height / 2];
      if (mobile) await page.touchscreen.tap(...xy);
      else await page.mouse.click(...xy);
      await page.waitForTimeout(300);
      facts.inert &&=
        page.url() === origin + "/" && page.context().pages().length === 1;
      facts.noExternalRequests = external === 0;
      facts.upload = s.enter
        ? (await page.locator("input[type=file]").count()) > 0
        : null;
      results.push({
        id: s.id,
        product: s.product,
        site: s.site,
        enter: s.enter,
        landmark: s.landmark,
        identity: s.identity,
        width,
        checks: facts,
      });
      console.error(s.id, width, facts);
      await page.close();
    }
  const receipt = {
    at: new Date().toISOString(),
    engine: "Chrome " + browser.version(),
    scope: digest(scope),
    runner: digest(readFileSync("scripts/check-surfaces.mjs", "utf8")),
    results,
  };
  console.log(verify(receipt), "workspace checks passed");
  if (process.argv[2])
    writeFileSync(process.argv[2], JSON.stringify(receipt, null, 2) + "\n");
} finally {
  await browser.close();
}
