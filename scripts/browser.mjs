import { chromium, webkit } from "playwright-core";
import assert from "node:assert/strict";
import fs from "node:fs";
import { records, catalog, validate } from "./validate.mjs";
import { filterRows } from "../src/queries.js";
const base = process.argv[2] || "http://127.0.0.1:4876";
const engine = process.env.ENGINE || "chrome";
const browser =
  engine === "webkit"
    ? await webkit.launch({ headless: true })
    : await chromium.launch({ channel: "chrome", headless: true });
const checks = [];
try {
  for (let width of [1536, 390, 320, 768, 1024, 360, 650, 1081, 1440]) {
    let mobile = width < 720,
      errors = [],
      bad = [],
      height = mobile ? 844 : 1024;
    let p = await browser.newPage({
      viewport: { width, height },
      isMobile: mobile,
      hasTouch: mobile,
      deviceScaleFactor: 1,
    });
    p.setDefaultTimeout(8000);
    p.on("pageerror", (e) => errors.push(e.message));
    p.on("response", (r) => {
      if (r.status() >= 400) bad.push([r.url(), r.status()]);
    });
    const click = (s) => p.locator(s).first().click(),
      check = async (id) => {
        await p.evaluate(() => document.fonts.ready); await p.evaluate(() => new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(()=>r())))); await p.waitForTimeout(130);
        const overflow = await p.evaluate(
          () => document.documentElement.scrollWidth - innerWidth,
        );
        assert(overflow < 2, width + " overflow " + id + " " + overflow);
        if (process.env.SHOTS && [1536, 390].includes(width))
          await p.screenshot({
            path: process.env.SHOTS + "/" + engine + "-" + id + width + ".png",
          });
      };
    await p.goto(base, { waitUntil: "load" });
    await p.waitForSelector(".hero");
    await p.evaluate(() => document.fonts.ready);
    await check("home");
    assert.equal(
      await p.locator(".inherit-feature").getAttribute("href"),
      "#study/7",
    );
    assert.equal(
      await p.locator(".studies a").first().getAttribute("href"),
      "#study/7",
    );
    let metrics = await p.evaluate(() => ({
      loadMs: Math.round(
        performance.getEntriesByType("navigation")[0].loadEventEnd,
      ),
      firstContentMs: Math.round(
        performance.getEntriesByName("first-contentful-paint")[0]?.startTime ||
          0,
      ),
      bytes: performance
        .getEntriesByType("resource")
        .reduce((n, r) => n + r.transferSize, 0),
    }));
    assert.equal(
      await p.locator(".metrics strong").first().innerText(),
      String(records.length),
    );
    await click(".btn");
    await p.waitForSelector(".searchbar");
    assert.equal(await p.locator("a.row").count(), records.length);
    if (mobile) await click(".filter");
    await p.waitForSelector(".filters");
    await check("explorer");
    if ([1536, 390].includes(width)) {
      await p.locator(".search input").fill("keyboard composer");
      for (let [i, v] of [
        [0, "VoiceForge"],
        [1, "Design"],
        [2, "Accepted"],
        [3, "Frontend development"],
        [4, "Operator accepted"],
      ])
        await p.locator("select").nth(i).selectOption(v);
      for (let i of [0, 1])
        await p.locator("input[type=date]").nth(i).fill("2026-12-21");
      await p.waitForSelector('a.row[href="#record/EIL-047"]');
      assert.equal(await p.locator("a.row").count(), 1);
      let event = p.waitForEvent("download");
      await click('[aria-label^="Export"]');
      let file = await (await event).path();
      assert.equal(JSON.parse(fs.readFileSync(file))[0].id, "EIL-047");
      await click("a.row");
      await p.waitForSelector(".split");
      await check("record");
      await click(".back");
      await p.waitForSelector("a.row");
      assert.equal(await p.locator("a.row").count(), 1);
      await click(".count button");
      assert.equal(await p.locator("a.row").count(), records.length);
      if (mobile) await click(".tools .mobile");
      else await click(".dropdown button");
      await click('header a[href="#competencies"]');
      await p.waitForSelector(".directory");
      await check("competencies");
      await click(".directory a");
      await p.waitForSelector("a.row");
      assert.equal(
        await p.locator("a.row").count(),
        filterRows(records, { skill: catalog.competencies[0] }).length,
      );
      await click('[aria-label="Search ledger"]');
      await p.locator("dialog input").fill("cache model");
      await click('dialog a[href="#record/EIL-075"]');
      await p.waitForSelector(".split");
    }
    for (const route of [
      "timeline",
      "lineage",
      "standards",
      "studies",
      "study/1",
      "study/6",
      "study/7",
      "procedure/architectural-inheritance",
      "record/EIL-134",
      "record/EIL-135",
      "record/EIL-136",
      "record/EIL-137",
      "study/8",
      "procedure/instructional-depth",
      "record/EIL-130",
      "record/EIL-131",
      "projects",
      "evidence",
      "record/EIL-108",
    ]) {
      await p.goto(base + "/#" + route);
      await check(route.replace("/", "_"));
      assert((await p.locator("main a").count()) > 0);
      if (route === "record/EIL-137") {
        assert.match(await p.locator(".split").innerText(), /composer/i);
        assert.equal(await p.locator('.split a[href="#procedure/stream-feedback"]').count(), 1);
      }
      if (route === "record/EIL-136") {
        assert.match(await p.locator(".split").innerText(), /too little to practice/i);
        assert.match(await p.locator(".split").innerText(), /Partial/);
        await click('.split a[href="#procedure/instructional-depth"]');
        await p.getByRole("heading",{name:/learner can transfer a skill/i}).waitFor();
      }
      if (route === "study/8") assert.match(await p.locator(".story").first().innerText(), /learner unprepared/i);
      if (route === "record/EIL-135") assert.match(await p.locator("main").innerText(), /public walkthrough stalled/i);
      if (route === "record/EIL-131") {
        assert.match(
          await p.locator(".split").innerText(),
          /Reboot behavior remains untested/,
        );
        await click('.split a[href="#procedure/service-lifecycle"]');
        await p
          .getByRole("heading", { name: /Check why a stopped service/ })
          .waitFor();
        await check("lifecycle");
      }
      if (route === "study/7") {
        assert.equal(
          await p.locator(".caseproof a[href^='#record/']").count(),
          11,
        );
        assert.match(await p.locator(".story").first().innerText(), /Open/i);
        await check("inheritance");
      }
      if (route === "study/6") {
        const map = p.locator(".coverage");
        await map.scrollIntoViewIfNeeded();
        await map.evaluate((el) => el.scrollIntoView({ block: "center" }));
        await check("workspaces");
        assert.equal(await map.locator(".surface").count(), 3);
        await map.getByRole("link", { name: /ClaimsForge/ }).click();
        await p.waitForSelector('.split a[href="#procedure/product-coverage"]');
        assert.equal(new URL(p.url()).hash, "#record/EIL-130");
        await click('.split a[href="#procedure/product-coverage"]');
        await p.getByRole("heading", { name: /Audit products/ }).waitFor();
        await check("procedureCoverage");
      }
      if (route === "lineage") {
        await click(".tabs button:nth-child(2)");
        assert.equal(
          await p.locator(".edge").count(),
          catalog.edges.filter((e) => e[2] === "Dependency").length,
        );
        await click(".edge a");
        await p.waitForSelector(".split");
      }
      if (route === "evidence") {
        await click("summary");
        await p.locator(".search input").fill("xyzabsentabc");
        assert.equal(await p.locator("a.row").count(), 0);
      }
    }
    await p.goto(base + "/#overview");
    await click("a.opentry");
    await p.waitForSelector(".oplist");
    await check("operations");
    const field = p.locator(".opfilter input");
    await field.fill("keyboard covers input");
    await p.locator(".opfilter select").selectOption("VoiceForge");
    assert.equal(
      await p.locator(".oplist a").first().getAttribute("href"),
      "#procedure/viewport",
    );
    await click(".oplist a");
    await p.waitForSelector(".opdetail");
    await check("procedure");
    assert(
      (
        await p.locator(".opdetail aside a").first().getAttribute("href")
      ).endsWith("skills/eil-viewport/SKILL.md"),
    );
    await click(".opdetail a[href='#record/EIL-047']");
    await p.waitForSelector(".split:not(.opdetail)");
    await click("aside a[href='#procedure/viewport']");
    await p.waitForSelector(".opdetail");
    await p.goBack();
    await p.goBack();
    await p.waitForSelector(".opdetail");
    await click(".back");
    await p.waitForSelector(".opfilter");
    assert.equal(await field.inputValue(), "keyboard covers input");
    await field.fill("xyzzynotfound");
    assert.equal(await p.locator(".oplist a").count(), 0);
    await click(".opcount button");
    assert.equal(
      await p.locator(".oplist a").count(),
      JSON.parse(fs.readFileSync("intelligence/manifest.json")).items.length,
    );
    assert.deepEqual(errors, []);
    assert.deepEqual(bad, []);
    checks.push({ width, height, ...metrics });
    console.log(checks.at(-1));
    await p.close();
  }
  console.log(
    JSON.stringify({
      engine,
      version: browser.version(),
      checks,
      ...validate(records),
    }),
  );
} finally {
  await browser.close();
}
