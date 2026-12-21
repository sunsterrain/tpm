export function readStoredAbVariant(value) {
  try {
    return window.localStorage.getItem(value);
  } catch {
    return null;
  }
}
