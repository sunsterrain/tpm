function MarkdownMathDetector({ onMath } = {}) {
  return function t(value) {
    let className = value.properties?.className;
    value.type === "element" &&
    Array.isArray(className) &&
    (className.includes("math-inline") || className.includes("math-display"))
      ? onMath?.()
      : value.children?.forEach(t);
  };
}
export { MarkdownMathDetector };
