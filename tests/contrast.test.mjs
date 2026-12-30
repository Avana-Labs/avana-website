import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const css = readFileSync("src/app/globals.css", "utf8");
function color(token) {
  const value = css.match(new RegExp(`${token}:\\s*([^;]+);`))?.[1].trim();
  if (value?.startsWith("var(")) return color(value.slice(4, -1));
  assert.match(value ?? "", /^#[\da-f]{6}$/i, `Unresolved color ${token}`);
  return value;
}
function luminance(hex) {
  return [1, 3, 5].map(offset => parseInt(hex.slice(offset, offset + 2), 16) / 255)
    .map(channel => channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4)
    .reduce((sum, channel, i) => sum + channel * [0.2126, 0.7152, 0.0722][i], 0);
}
function contrast(a, b) {
  const values = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (values[0] + 0.05) / (values[1] + 0.05);
}

test("the brand tokens are the Avana purples", () => {
  assert.equal(color("--color-brand"), "#978EFF");
  assert.equal(color("--color-brand-light"), "#BAB7FF");
});

test("accent text stays readable on white", () => {
  assert.equal(color("--color-type-accent"), color("--avana-ink"));
  assert.ok(contrast(color("--color-type-accent"), "#ffffff") >= 4.5);
});

test("the existing unified gray remains readable on white", () => {
  assert.ok(contrast(color("--type-color-secondary"), "#ffffff") >= 4.5);
});

test("Avana purple controls keep white text", () => {
  const files = [
    "src/app/[locale]/brand/page.tsx",
    "src/app/[locale]/earn/page.tsx",
    "src/app/[locale]/leverage/multiply-content.tsx",
    "src/app/[locale]/newsroom/blog-index.tsx",
    "src/app/[locale]/not-found.tsx",
    "src/app/[locale]/page.tsx",
    "src/components/footer.tsx",
    "src/components/homepage/HomepageNewsroomSection.tsx",
    "src/components/root-not-found-document.tsx",
    "src/components/shared/SandboxNotice.tsx",
    "src/components/try-avana-cta-section.tsx",
  ];

  for (const file of files) {
    const source = readFileSync(file, "utf8");
    assert.doesNotMatch(source, /\bbg-brand\b(?![-/])[^"`\n]*text-foreground/);
    assert.doesNotMatch(source, /hover:bg-brand\b(?![-/])[^"`\n]*hover:text-foreground/);
  }
});
