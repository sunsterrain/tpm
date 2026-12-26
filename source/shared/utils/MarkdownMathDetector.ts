interface HtmlNode {
  type: string;
  properties?: { className?: unknown };
  children?: HtmlNode[];
}

/** Markdown plugin that calls `onMath` for each formula in the text. */
export function MarkdownMathDetector({ onMath }: { onMath?: () => void } = {}) {
  return function visitNode(node: HtmlNode) {
    const className = node.properties?.className;
    if (
      node.type === "element" &&
      Array.isArray(className) &&
      (className.includes("math-inline") || className.includes("math-display"))
    ) {
      onMath?.();
    } else {
      node.children?.forEach(visitNode);
    }
  };
}
