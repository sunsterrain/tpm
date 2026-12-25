function UnderlinePlugin() {
  return function e(tree) {
    if (!tree.children) return;
    const items = [];
    const nodeStack = [items];
    for (const item of tree.children) {
      if (item.type === "raw" && item.value === "<u>") nodeStack.push([]);
      else if (
        item.type === "raw" &&
        item.value === "</u>" &&
        nodeStack.length > 1
      ) {
        const last = nodeStack.pop();
        nodeStack[nodeStack.length - 1].push({
          type: "element",
          tagName: "u",
          properties: {},
          children: last,
        });
      } else {
        e(item);
        nodeStack[nodeStack.length - 1].push(item);
      }
    }
    for (; nodeStack.length > 1; ) {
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
export { UnderlinePlugin };
