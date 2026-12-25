import { Text } from "../../../shared/ui/Text.jsx";

export const filterAndHighlightResults = (
  items,
  text,
  limit = 50,
  minLength = 2,
) => {
  if (text.trim().length < minLength)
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
        const isTitleMatch = lowerCased2.includes(lowerCased);
        const isDescriptionMatch = lowerCased3.includes(lowerCased);
        if (!isTitleMatch && !isDescriptionMatch) return null;
        highlighted[item.id] = {};
        if (isTitleMatch) {
          const titleParts = [];
          const index = lowerCased2.indexOf(lowerCased);
          titleParts.push(
            item.title.substring(0, index),
            <Text tone="blackPlain" fill="yellow">
              {item.title.substring(index, index + text.length)}
            </Text>,
            item.title.substring(index + text.length),
          );
          highlighted[item.id].title = titleParts;
        }
        if (isDescriptionMatch) {
          const descriptionParts = [];
          const index = lowerCased3.indexOf(lowerCased);
          descriptionParts.push(
            index > 50
              ? "..." + item.description.substring(index - 20, index)
              : item.description.substring(0, index),
            <Text tone="blackPlain" fill="yellow">
              {item.description.substring(index, index + text.length)}
            </Text>,
            item.description.substring(index + text.length),
          );
          highlighted[item.id].description = descriptionParts;
        }
        return {
          item,
          score: +!!isTitleMatch,
        };
      })
      .filter(Boolean)
      .sort((left, right) => right.score - left.score)
      .map((item) => item.item)
      .slice(0, limit),
    highlighted,
  };
};
