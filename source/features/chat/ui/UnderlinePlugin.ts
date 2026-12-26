export function UnderlinePlugin() {
  return function visitNode(tree: any) {
    if (!tree.children) return;
    const items: any[] = [];
    const nodeStack: any[] = [items];
    for (const item of tree.children) {
      if (item.type === "raw" && item.value === "<u>") nodeStack.push([]);
      else if (item.type === "raw" && item.value === "</u>" && nodeStack.length > 1) {
        const last = nodeStack.pop();
        nodeStack[nodeStack.length - 1].push({
          type: "element",
          tagName: "u",
          properties: {},
          children: last,
        });
      } else {
        visitNode(item);
        nodeStack[nodeStack.length - 1].push(item);
      }
    }
    while (nodeStack.length > 1) {
      const last = nodeStack.pop();
      nodeStack[nodeStack.length - 1].push(
        {
          type: "raw",
          value: "<u>",
        },
        ...last,
      );
    }
    tree.children = items;
  };
}
