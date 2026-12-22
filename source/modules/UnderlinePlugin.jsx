function UnderlinePlugin() {
  return function e(value) {
    if (!value.children) return;
    const items = [];
    const items2 = [items];
    for (const item of value.children) {
      if (item.type === "raw" && item.value === "<u>") items2.push([]);
      else if (
        item.type === "raw" &&
        item.value === "</u>" &&
        items2.length > 1
      ) {
        const last = items2.pop();
        items2[items2.length - 1].push({
          type: "element",
          tagName: "u",
          properties: {},
          children: last,
        });
      } else {
        e(item);
        items2[items2.length - 1].push(item);
      }
    }
    for (; items2.length > 1; ) {
      const last = items2.pop();
      items2[items2.length - 1].push(
        {
          type: "raw",
          value: "<u>",
        },
        ...last,
      );
    }
    value.children = items;
  };
}
export { UnderlinePlugin };
