export function nextHeaderScroll(y: number, anchor: number, hidden: boolean) {
  if (y <= 80) return { anchor: y, hidden: false };
  if (y - anchor >= 24) return { anchor: y, hidden: true };
  if (anchor - y >= 10) return { anchor: y, hidden: false };
  return { anchor, hidden };
}
