// Props that show the app-wide tooltip on hover: `<Button {...tooltip("Copy")}>`.
export function tooltip(content, options = {}) {
  const props = { "data-tooltip-id": "global", "data-tooltip-content": content };
  if (options.place) props["data-tooltip-place"] = options.place;
  if ("hidden" in options) props["data-tooltip-hidden"] = options.hidden;
  return props;
}
