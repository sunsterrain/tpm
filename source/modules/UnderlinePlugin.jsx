function UnderlinePlugin() {
  return function e(value) {
    if (!value.children) return;
    let items = [],
      items2 = [items];
    for (let item of value.children)
      if ("raw" === item.type && "<u>" === item.value) items2.push([]);
      else if (
        "raw" === item.type &&
        "</u>" === item.value &&
        items2.length > 1
      ) {
        let last = items2.pop();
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
    for (; items2.length > 1; ) {
      let last = items2.pop();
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
