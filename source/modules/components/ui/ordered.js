// Class names in the order the props were written, so a call site reads like the class attribute it replaced.
// `axes` maps a prop name to its class tokens: a string for a flag, an object for a choice. Props that are
// not in `axes` are returned untouched in `rest`.
export function ordered(props, axes) {
  const names = [];
  const rest = {};
  for (const [key, value] of Object.entries(props)) {
    if (key === "className" || key === "extraClassName") names.push(value);
    else if (!Object.hasOwn(axes, key)) rest[key] = value;
    else if (typeof axes[key] === "string") {
      if (value) names.push(axes[key]);
    } else names.push(axes[key][value]);
  }
  return { className: names.filter(Boolean).join(" "), rest };
}
