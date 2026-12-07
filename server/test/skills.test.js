import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";

const dir = new URL("../../web/skills/", import.meta.url);
const { skills } = JSON.parse(fs.readFileSync(new URL("index.json", dir), "utf8"));
const files = fs.readdirSync(dir).filter((f) => f.endsWith(".md")).map((f) => f.slice(0, -3));

test("every skill in index.json has a file, and every file is listed", () => {
  const ids = skills.map((s) => s.id);
  assert.deepEqual(ids.filter((id) => !files.includes(id)), [], "listed but no .md file");
  assert.deepEqual(files.filter((f) => !ids.includes(f)), [], ".md file not in index.json");
  assert.equal(new Set(ids).size, ids.length, "duplicate skill ids");
});

test("every skill has a name, description, tags and front matter", () => {
  for (const s of skills) {
    assert.ok(s.name && s.description && Array.isArray(s.tags) && s.tags.length, `${s.id}: missing fields`);
    const md = fs.readFileSync(new URL(`${s.id}.md`, dir), "utf8");
    assert.match(md, /^---\n[\s\S]*?description:[\s\S]*?\n---/, `${s.id}: missing front matter`);
  }
});
