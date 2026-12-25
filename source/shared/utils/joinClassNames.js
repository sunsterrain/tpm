// Class names in one string, without the ones that are switched off
export function joinClassNames(...classNames) {
  return classNames.filter(Boolean).join(" ");
}
