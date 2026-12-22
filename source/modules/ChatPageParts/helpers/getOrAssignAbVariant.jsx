export function getOrAssignAbVariant(value) {
  let text = 0.5 > Math.random() ? "a" : "b";
  try {
    let storedValue = window.localStorage.getItem(value);
    if (storedValue !== null) return storedValue;
    window.localStorage.setItem(value, text);
    return text;
  } catch {
    return text;
  }
}
