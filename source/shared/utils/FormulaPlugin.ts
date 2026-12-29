import RehypeKatex from "rehype-katex";
import { isFormula, type HtmlNode } from "./MarkdownMathDetector.ts";

/** Markdown plugin that draws each formula inside the element that holds its source. Loaded when a text has formulas. */
export function FormulaPlugin() {
  const drawFormulas: any = RehypeKatex();
  return function visitNode(node: HtmlNode, file: any) {
    if (isFormula(node)) {
      const holder = { type: "root", children: [{ ...node }] };
      drawFormulas(holder, file);
      node.children = holder.children;
    } else {
      node.children?.forEach((child) => visitNode(child, file));
    }
  };
}
