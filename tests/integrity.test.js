// SPDX-FileCopyrightText: 2026 Pedro Sordo Martínez <amurlaniakea@gmail.com>
// SPDX-License-Identifier: AGPL-3.0-or-later
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
test("repository files, AGPL-3.0 license, trilingual UI and scientific DOI are present", () => {
  const html = fs.readFileSync("index.html", "utf8");
  const readme = fs.readFileSync("README.md", "utf8");
  const license = fs.readFileSync("LICENSE", "utf8");
  assert.ok(license.length > 10000);
  assert.match(license, /GNU AFFERO GENERAL PUBLIC LICENSE/);
  assert.match(html, /SPDX-License-Identifier: AGPL-3.0-or-later/);
  assert.match(html, /data-lang="es"/);
  assert.match(html, /data-lang="fr"/);
  assert.match(html, /data-lang="en"/);
  assert.match(readme, /10\.1113\/jphysiol\.1952\.sp004764/);
});
