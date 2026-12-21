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
  let options = {},
    lowerCased = text.toLowerCase();
  return {
    filteredList: items
      .map((item) => {
        let lowerCased2 = (item.title || "").toLowerCase(),
          lowerCased3 = (item.description || "").toLowerCase(),
          value3 = lowerCased2.includes(lowerCased),
          value4 = lowerCased3.includes(lowerCased);
        if (!value3 && !value4) return null;
        options[item.id] = {};
        if (value3) {
          let items2 = [],
            index = lowerCased2.indexOf(lowerCased);
          items2.push(
            item.title.substring(0, index),
            <span className="bg-yellow-500 text-black">
              {item.title.substring(index, index + text.length)}
            </span>,
            item.title.substring(index + text.length),
          );
          options[item.id].title = items2;
        }
        if (value4) {
          let items2 = [],
            index = lowerCased3.indexOf(lowerCased);
          items2.push(
            index > 50
              ? "..." + item.description.substring(index - 20, index)
              : item.description.substring(0, index),
            <span className="bg-yellow-500 text-black">
              {item.description.substring(index, index + text.length)}
            </span>,
            item.description.substring(index + text.length),
          );
          options[item.id].description = items2;
        }
        return {
          item: item,
          score: +!!value3,
        };
      })
      .filter(Boolean)
      .sort((left, right) => right.score - left.score)
      .map((item) => item.item)
      .slice(0, value),
    highlighted: options,
  };
};
