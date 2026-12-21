let items = ["http:", "https:"];
function IsHttpUrl(props) {
  if ("string" != typeof props) return false;
  try {
    return items.includes(new URL(props).protocol);
  } catch {
    return false;
  }
}
export { IsHttpUrl };
