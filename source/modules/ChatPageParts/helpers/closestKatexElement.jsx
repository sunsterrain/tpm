export function closestKatexElement(value) {
  let element =
    value.nodeType === Node.ELEMENT_NODE ? value : value.parentElement;
  return element?.closest(".katex-display") || element?.closest(".katex");
}
