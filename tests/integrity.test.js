import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
test("index.html exists and has valid structure", () => {
  const html = fs.readFileSync("index.html", "utf8");
  assert.ok(html.length > 1000);
  assert.match(html, /<html/i);
});
