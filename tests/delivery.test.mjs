import { qualifyPublicDelivery } from "../tools/delivery.mjs";
import { createHash, randomBytes } from "node:crypto";
import { test } from "node:test";
import assert from "node:assert/strict";
const digest = (b) => createHash("sha256").update(b).digest("hex");
for (const defect of [
  "none",
  "private",
  "redirect",
  "monolith",
  "replacement",
  "corruption",
  "old archive",
  "no retry",
  "stall",
  "no movement",
  "static screenshot",
  "silent downgrade",
  "wrong engine",
  "desktop only",
]) {
  test("public delivery fixture · " + defect, async () => {
    const part = randomBytes(128),
      loader = randomBytes(34),
      url = "https://example.invalid/",
      scene = digest(part);
    const policy = {
      access: "public",
      url,
      scene,
      archive: scene,
      release: "v1",
      parts: [{ name: "a.bin", sha: scene }],
      loader: digest(loader),
      maxEntry: 64,
      maxPart: 128,
      engine: "engine",
      quality: { mobile: "native", desktop: "native" },
      minWalk: 1,
    };
    const reviewer = {
      read: async (u) => ({
        status: defect === "private" ? 403 : 200,
        url: defect === "redirect" ? url + "invite" : u,
        body:
          u === url
            ? defect === "monolith"
              ? part
              : defect === "replacement"
                ? randomBytes(34)
                : loader
            : defect === "corruption"
              ? loader
              : part,
      }),
      launcher: (b) => b,
      unpack: (b) => b,
      download: () => (defect === "old archive" ? loader : part),
      walk: async (_, profile) => ({
        url,
        profile: defect === "desktop only" ? "desktop" : profile,
        engine: defect === "wrong engine" ? "other" : "engine",
        scene,
        retried: defect !== "no retry",
        progress: defect !== "stall",
        quality: defect === "silent downgrade" ? "small" : "native",
        metres: defect === "no movement" ? 0 : 2,
        before: loader,
        after: defect === "static screenshot" ? loader : part,
      }),
    };
    if (defect === "none")
      assert((await qualifyPublicDelivery(policy, reviewer)).delivery);
    else
      await assert.rejects(
        qualifyPublicDelivery(policy, reviewer),
        assert.AssertionError,
      );
  });
}
