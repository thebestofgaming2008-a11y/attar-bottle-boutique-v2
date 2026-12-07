import { readFileSync } from "node:fs";
import { expect, test } from "vitest";

const shell = readFileSync(
  new URL("../src/components/store/StoreShell.tsx", import.meta.url),
  "utf8",
);
const css = readFileSync(new URL("../src/styles.css", import.meta.url), "utf8");

test("homepage never hides either bar while other routes keep the scroll behaviour", () => {
  expect(shell).toContain('state.location.pathname === "/"');
  expect(shell).toContain(
    '!isHomepage && headerHidden && !menuOpen && !cart.open ? "true" : undefined',
  );
});

test("scrolling and the open menu both activate the solid header", () => {
  expect(shell).toContain("setScrolled(window.scrollY > 18)");
  expect(shell).toContain("data-solid={scrolled || menuOpen || undefined}");
  expect(shell).toContain('marginTop: "var(--announcement-height, 0px)"');
  expect(shell).toContain('window.addEventListener("scroll", update, { passive: true })');
  expect(shell).toContain('window.removeEventListener("scroll", update)');
});

test("the scrolled header covers artwork instead of blending with it", () => {
  const solid = css.match(/\.store-site-header\[data-solid="true"\]\s*\{([^}]+)\}/)?.[1];
  expect(solid).toContain("background-color: #080808");
  expect(solid).toContain("mix-blend-mode: normal");
  expect(solid).toContain("top: 0");
  expect(solid).not.toContain("backdrop-filter");
  expect(css).toMatch(
    /prefers-reduced-motion: reduce\)[\s\S]*?\.store-site-header\s*\{\s*transition: none/,
  );
});
