interface HtmlNode {
  type: string;
  tagName?: string;
  properties?: Record<string, any>;
  children?: HtmlNode[];
}

const isElement = (node: HtmlNode) => node.type === "element";

function hasClass(node: HtmlNode | undefined, name: string) {
  const className = node?.properties?.className;
  return Array.isArray(className) && className.includes(name);
}

function addDetails(node: HtmlNode, parent: HtmlNode) {
  const properties = (node.properties ||= {});
  if (node.tagName === "li") {
    const input = [node, ...(node.children || [])]
      .flatMap((item) => item.children || [])
      .find((item) => item.tagName === "input");
    if (input) properties.checked = Boolean(input.properties?.checked);
    properties.index = parent.children!.filter(isElement).indexOf(node);
    properties.ordered = parent.tagName === "ol";
  } else if (hasClass(node, "math-inline")) {
    node.tagName = "span";
    properties.className = ["math", "math-inline"];
  } else if (node.tagName === "pre" && hasClass(node.children?.[0], "math-display")) {
    node.tagName = "div";
    properties.className = ["math", "math-display"];
    node.children = node.children![0].children;
  } else if (node.tagName === "code" && parent.tagName !== "pre") {
    properties.inline = true;
  }
}

/**
 * Markdown plugin that tells the components in `createMarkdownComponents` what they cannot see themselves:
 * whether code is part of a sentence, and where a list item stands in its list.
 * It also puts formulas in a plain `span` or `div`, so they are not taken for code.
 */
export function ElementDetailsPlugin() {
  return function visitNode(parent: HtmlNode) {
    parent.children?.forEach((node) => {
      if (isElement(node)) addDetails(node, parent);
      visitNode(node);
    });
  };
}
