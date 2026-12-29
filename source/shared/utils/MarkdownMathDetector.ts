export interface HtmlNode {
  type: string;
  properties?: { className?: unknown };
  children?: HtmlNode[];
}

export function isFormula(node: HtmlNode) {
  const className = node.properties?.className;
  return (
    node.type === "element" &&
    Array.isArray(className) &&
    (className.includes("math-inline") || className.includes("math-display"))
  );
}

/** Markdown plugin that calls `onMath` for each formula in the text. */
export function MarkdownMathDetector({ onMath }: { onMath?: () => void } = {}) {
  return function visitNode(node: HtmlNode) {
    if (isFormula(node)) onMath?.();
    else node.children?.forEach(visitNode);
  };
}
