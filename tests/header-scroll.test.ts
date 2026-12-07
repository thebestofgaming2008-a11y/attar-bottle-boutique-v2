import { expect, test } from "vitest";
import { nextHeaderScroll } from "../src/lib/headerScroll";

test("header hides down and returns promptly up without reacting to jitter", () => {
  expect(nextHeaderScroll(125, 100, false)).toEqual({ anchor: 125, hidden: true });
  expect(nextHeaderScroll(122, 125, true)).toEqual({ anchor: 125, hidden: true });
  expect(nextHeaderScroll(115, 125, true)).toEqual({ anchor: 115, hidden: false });
  expect(nextHeaderScroll(120, 115, false)).toEqual({ anchor: 115, hidden: false });
});
test("top of page always restores navigation", () => {
  expect(nextHeaderScroll(0, 130, true).hidden).toBe(false);
  expect(nextHeaderScroll(80, 100, true).hidden).toBe(false);
});
