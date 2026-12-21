export const filterAndHighlightResults = (e, t, s = 50, a = 2) => {
  if (t.trim().length < a)
    return {
      filteredList: [],
      highlighted: {},
    };
  let n = {},
    i = t.toLowerCase();
  return {
    filteredList: e
      .map((e) => {
        let s = (e.title || "").toLowerCase(),
          a = (e.description || "").toLowerCase(),
          r = s.includes(i),
          l = a.includes(i);
        if (!r && !l) return null;
        n[e.id] = {};
        if (r) {
          let a = [],
            r = s.indexOf(i);
          a.push(
            e.title.substring(0, r),
            <span className="bg-yellow-500 text-black">
              {e.title.substring(r, r + t.length)}
            </span>,
            e.title.substring(r + t.length),
          );
          n[e.id].title = a;
        }
        if (l) {
          let s = [],
            r = a.indexOf(i);
          s.push(
            r > 50
              ? "..." + e.description.substring(r - 20, r)
              : e.description.substring(0, r),
            <span className="bg-yellow-500 text-black">
              {e.description.substring(r, r + t.length)}
            </span>,
            e.description.substring(r + t.length),
          );
          n[e.id].description = s;
        }
        return {
          item: e,
          score: +!!r,
        };
      })
      .filter(Boolean)
      .sort((e, t) => t.score - e.score)
      .map((e) => e.item)
      .slice(0, s),
    highlighted: n,
  };
};
