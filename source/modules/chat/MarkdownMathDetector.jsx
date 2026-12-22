function MarkdownMathDetector({ onMath } = {}) {
  return function t(parameters) {
    const className = parameters.properties?.className;
    if (
      parameters.type === "element" &&
      Array.isArray(className) &&
      (className.includes("math-inline") || className.includes("math-display"))
    ) {
      onMath?.();
    } else {
      parameters.children?.forEach(t);
    }
  };
}
export { MarkdownMathDetector };
