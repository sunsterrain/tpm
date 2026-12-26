export function closestKatexElement(startContainer: any) {
  const startElement =
    startContainer.nodeType === Node.ELEMENT_NODE ? startContainer : startContainer.parentElement;
  return startElement?.closest(".katex-display") || startElement?.closest(".katex");
}
