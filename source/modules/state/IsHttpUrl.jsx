const items = ["http:", "https:"];
function IsHttpUrl(props) {
  if (typeof props != "string") return false;
  try {
    return items.includes(new URL(props).protocol);
  } catch {
    return false;
  }
}
export { IsHttpUrl };
