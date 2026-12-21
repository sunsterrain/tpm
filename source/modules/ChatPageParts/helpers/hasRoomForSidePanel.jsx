export function hasRoomForSidePanel(value, value2) {
  if (window.innerWidth < 1024) return false;
  let amount = window.innerWidth - value2,
    value3 = Math.min(amount / 2, value.maxWidth ?? 1 / 0);
  return amount - value3 >= 600;
}
