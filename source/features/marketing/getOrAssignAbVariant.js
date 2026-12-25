export function getOrAssignAbVariant(storageKey) {
  const orAssignAbVariant = Math.random() < 0.5 ? "a" : "b";
  try {
    const storedValue = window.localStorage.getItem(storageKey);
    if (storedValue !== null) return storedValue;
    window.localStorage.setItem(storageKey, orAssignAbVariant);
    return orAssignAbVariant;
  } catch {
    return orAssignAbVariant;
  }
}
