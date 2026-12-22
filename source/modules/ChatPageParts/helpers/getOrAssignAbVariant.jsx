export function getOrAssignAbVariant(value) {
  const orAssignAbVariant = Math.random() < 0.5 ? "a" : "b";
  try {
    const storedValue = window.localStorage.getItem(value);
    if (storedValue !== null) return storedValue;
    window.localStorage.setItem(value, orAssignAbVariant);
    return orAssignAbVariant;
  } catch {
    return orAssignAbVariant;
  }
}
