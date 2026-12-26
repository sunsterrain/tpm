// Class names in one string, without the ones that are switched off
export function joinClassNames(...classNames: Array<string | false | null | undefined | 0>) {
  return classNames.filter(Boolean).join(" ");
}
