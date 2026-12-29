import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

test("static export contains the academic portfolio", async () => {
  const html = await readFile(new URL("../out/index.html", import.meta.url), "utf8");

  assert.match(html, /Sunghyun Park — Robotics/);
  assert.match(html, /Selected Projects/);
  assert.match(html, /University Mobile Management Agent/);
  assert.match(html, /Reconstructing Privileged State from Joint History/);
  assert.match(html, /CoHuB: A Simulation Benchmark for Multi-Humanoid Collaboration/);
  assert.ok(html.indexOf("CoHuB: A Simulation Benchmark") < html.indexOf("JOSE: Reconstructing"));
  assert.match(html, /Also accepted to the 8th Robot Learning Workshop at NeurIPS 2026\./);
  assert.match(html, /Accepted to ICLR 2027\./);
  assert.doesNotMatch(html, /Under review for ICLR 2027/);
  assert.match(html, /Accepted to IEEE RAS Humanoids 2026 Workshop on Trustworthy Humanoid Systems\./);
  assert.match(html, /Under review for ICRA 2027\./);
  assert.match(html, /Co-first authors\./);
  assert.ok(html.indexOf('id="news"') < html.indexOf('id="publication"'));
  assert.ok(html.indexOf("CoHuB accepted to ICLR 2027") < html.indexOf("JOSE accepted as a poster"));
  assert.ok(html.indexOf("JOSE accepted as a poster") < html.indexOf("CoHuB accepted to the 8th Robot Learning Workshop"));
  assert.match(html, /A Robotic Hand/);
  assert.match(html, /A Low-Cost Bipedal Robot/);
  assert.match(html, /Machine Learning and Control Systems Laboratory/);
  assert.match(html, /href="\/cv\.pdf"/);
  assert.match(html, /src="\/videos\/umma\.mp4"/);
  assert.match(html, /src="\/videos\/palma\.mp4"/);
  assert.match(html, /src="\/videos\/dextra\.mp4"/);
  assert.match(html, /JOSE main figure/);
  assert.doesNotMatch(html, /Designer &amp; Developer|hello@example|Research Interface/);
});
