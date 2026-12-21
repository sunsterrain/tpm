let e = ["http:", "https:"];
function IsHttpUrl_f(t) {
  if ("string" != typeof t) return false;
  try {
    return e.includes(new URL(t).protocol);
  } catch {
    return false;
  }
}
export { IsHttpUrl_f };
