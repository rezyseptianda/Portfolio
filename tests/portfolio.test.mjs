import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import test from "node:test";

const rootDir = process.cwd();

test("CV PDF exists and is a valid PDF document", () => {
  const cvPath = path.join(rootDir, "public", "cv", "Rezy-Septianda-CV.pdf");
  assert.ok(fs.existsSync(cvPath), "Expected public/cv/Rezy-Septianda-CV.pdf to exist");

  const buffer = fs.readFileSync(cvPath);
  const content = buffer.toString("latin1");
  assert.match(content, /^%PDF-\d\.\d/, "CV PDF should start with a valid %PDF-x.y header");
  assert.ok(
    content.includes("startxref") || content.includes("xref"),
    "CV PDF should contain an xref or startxref reference"
  );
  assert.ok(content.includes("%%EOF"), "CV PDF should end with %%EOF marker");
  assert.ok(buffer.length > 500, "CV PDF should not be empty");
});

test("centralized portfolio data contains required owner identity and domain", () => {
  const dataPath = path.join(rootDir, "src", "data", "portfolio.ts");
  assert.ok(fs.existsSync(dataPath), "Expected src/data/portfolio.ts to exist");

  const source = fs.readFileSync(dataPath, "utf8");
  assert.ok(source.includes("Rezy Septianda"), "Must include owner full name");
  assert.ok(source.includes("https://rezyseptianda.com"), "Must include production domain");
  assert.ok(source.includes("/cv/Rezy-Septianda-CV.pdf"), "Must reference local CV path");
});

test("all referenced public visual assets exist on disk", () => {
  const dataPath = path.join(rootDir, "src", "data", "portfolio.ts");
  const source = fs.readFileSync(dataPath, "utf8");
  const imageMatches = source.matchAll(/["'](\/images\/[^"']+)["']/g);

  const checked = new Set();
  for (const match of imageMatches) {
    const relativeAsset = match[1];
    if (checked.has(relativeAsset)) continue;
    checked.add(relativeAsset);
    const fullPath = path.join(rootDir, "public", relativeAsset.replace(/^\//, ""));
    assert.ok(fs.existsSync(fullPath), `Missing public asset: ${relativeAsset}`);
  }
  assert.ok(checked.size >= 1, "Expected at least 1 referenced local image asset");
});

test("verified project archive contains 6 unique entries", () => {
  const projectsPath = path.join(rootDir, "src", "data", "projects.ts");
  assert.ok(fs.existsSync(projectsPath), "Expected src/data/projects.ts to exist");

  const source = fs.readFileSync(projectsPath, "utf8");
  for (const title of [
    "TEMANKAMU",
    "MAINTENX",
    "ECOFLOW",
    "FOODSAVER",
    "UPT DTI BOOKING",
    "SAMSAT INVENTORY",
  ]) {
    assert.ok(source.includes(`"${title}"`), `Expected verified project: ${title}`);
  }
});

test("pure portfolio helper behaviors match contract", async () => {
  const helperModule = await import("../src/lib/portfolio.ts");

  const mailto = helperModule.buildMailtoHref(
    "hello@rezyseptianda.com",
    "Hello Rezy",
    "Line one"
  );
  assert.equal(
    mailto,
    "mailto:hello@rezyseptianda.com?subject=Hello%20Rezy&body=Line%20one"
  );

  assert.equal(helperModule.isSafeExternalUrl("https://rezyseptianda.com"), true);
  assert.equal(helperModule.isSafeExternalUrl("http://example.com"), true);
  assert.equal(helperModule.isSafeExternalUrl("javascript:alert(1)"), false);
  assert.equal(helperModule.isSafeExternalUrl(undefined), false);

  const sampleProjects = [
    { id: "1", category: "Web App" },
    { id: "2", category: "Design System" },
    { id: "3", category: "Web App" },
  ];
  assert.deepEqual(
    helperModule.getProjectCategories(sampleProjects, "All"),
    ["All", "Web App", "Design System"]
  );
  assert.equal(
    helperModule.filterProjectsByCategory(sampleProjects, "Web App", "All").length,
    2
  );
  assert.equal(
    helperModule.filterProjectsByCategory(sampleProjects, "All", "All").length,
    3
  );
  assert.equal(
    helperModule.filterProjectsByCategory(sampleProjects, "Unknown", "All").length,
    0
  );
});
