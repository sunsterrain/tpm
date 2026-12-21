function MarkdownMathDetector({ onMath } = {}) {
  return function t(n) {
    let r = n.properties?.className;
    "element" === n.type &&
    Array.isArray(r) &&
    (r.includes("math-inline") || r.includes("math-display"))
      ? onMath?.()
      : n.children?.forEach(t);
  };
}
export { MarkdownMathDetector };
