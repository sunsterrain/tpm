export function joinClassNames(...args) {
  return args.filter(Boolean).join(" ");
}
