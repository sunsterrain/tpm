// Class names for a value that may change per breakpoint: a plain value, or { base, sm, "@600", ... }.
// `base` has no prefix, "@N" is a container at least N px wide (`@[Npx]:`), anything else is the variant itself.
export const variantOf = (key) =>
  key === "base"
    ? ""
    : /^@\d+(\.\d+)?$/.test(key)
      ? `@[${key.slice(1)}px]:`
      : key + ":";
export function breakpointClasses(prefix, value) {
  if (value === undefined || value === null) return [];
  if (typeof value !== "object") return [prefix + value];
  return Object.entries(value).map(([key, v]) => variantOf(key) + prefix + v);
}
