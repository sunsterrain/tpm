// Class names in the order the props were written, so a call site reads like the class attribute it replaced.
// `axes` maps a prop name to its class tokens: a string for a flag, an object for a choice. Props that are
// not in `axes` are returned untouched in `rest`.
export function ordered(props: any, axes: any) {
  const names: any[] = [];
  const rest: Record<string, any> = {};
  for (const [key, name] of Object.entries<any>(props)) {
    if (key === "className" || key === "extraClassName") names.push(name);
    else if (!Object.hasOwn(axes, key)) rest[key] = name;
    else if (typeof axes[key] === "string") {
      if (name) names.push(axes[key]);
    } else names.push(axes[key][name]);
  }
  return { className: names.filter(Boolean).join(" "), rest };
}
