export const filterAndHighlightResults = (
  items,
  text,
  value = 50,
  value2 = 2,
) => {
  if (text.trim().length < value2)
    return {
      filteredList: [],
      highlighted: {},
    };
  const highlighted = {};
  const lowerCased = text.toLowerCase();
  return {
    filteredList: items
      .map((item) => {
        const lowerCased2 = (item.title || "").toLowerCase();
        const lowerCased3 = (item.description || "").toLowerCase();
        const value3 = lowerCased2.includes(lowerCased);
        const value4 = lowerCased3.includes(lowerCased);
        if (!value3 && !value4) return null;
        highlighted[item.id] = {};
        if (value3) {
          const items2 = [];
          const index = lowerCased2.indexOf(lowerCased);
          items2.push(
            item.title.substring(0, index),
            <span className="bg-yellow-500 text-black">
              {item.title.substring(index, index + text.length)}
            </span>,
            item.title.substring(index + text.length),
          );
          highlighted[item.id].title = items2;
        }
        if (value4) {
          const items2 = [];
          const index = lowerCased3.indexOf(lowerCased);
          items2.push(
            index > 50
              ? "..." + item.description.substring(index - 20, index)
              : item.description.substring(0, index),
            <span className="bg-yellow-500 text-black">
              {item.description.substring(index, index + text.length)}
            </span>,
            item.description.substring(index + text.length),
          );
          highlighted[item.id].description = items2;
        }
        return {
          item,
          score: +!!value3,
        };
      })
      .filter(Boolean)
      .sort((left, right) => right.score - left.score)
      .map((item) => item.item)
      .slice(0, value),
    highlighted,
  };
};
