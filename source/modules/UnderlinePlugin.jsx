let UnderlinePluginSection1;
UnderlinePluginSection1 = {
  f: function () {
    return function e(t) {
      if (!t.children) return;
      let n = [],
        r = [n];
      for (let n of t.children) if ("raw" === n.type && "<u>" === n.value) r.push([]);else if ("raw" === n.type && "</u>" === n.value && r.length > 1) {
        let e = r.pop();
        r[r.length - 1].push({
          type: "element",
          tagName: "u",
          properties: {},
          children: e
        });
      } else e(n), r[r.length - 1].push(n);
      for (; r.length > 1;) {
        let e = r.pop();
        r[r.length - 1].push({
          type: "raw",
          value: "<u>"
        }, ...e);
      }
      t.children = n;
    };
  }
};
export { UnderlinePluginSection1 };
