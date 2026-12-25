export function closestKatexElement(startContainer) {
  const element =
    startContainer.nodeType === Node.ELEMENT_NODE
      ? startContainer
      : startContainer.parentElement;
  return element?.closest(".katex-display") || element?.closest(".katex");
}
