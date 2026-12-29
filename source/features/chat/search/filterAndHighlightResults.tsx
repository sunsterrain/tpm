import { Text } from "../../../shared/ui/Text.tsx";

export const filterAndHighlightResults = (
  items: any[],
  text: string,
  limit = 50,
  minLength = 2,
) => {
  if (text.trim().length < minLength)
    return {
      filteredList: [],
      highlighted: {},
    };
  const highlighted: Record<string, any> = {};
  const lowerCasedQuery = text.toLowerCase();
  return {
    filteredList: items
      .map((item) => {
        const lowerCasedTitle = (item.title || "").toLowerCase();
        const lowerCasedDescription = (item.description || "").toLowerCase();
        const isTitleMatch = lowerCasedTitle.includes(lowerCasedQuery);
        const isDescriptionMatch = lowerCasedDescription.includes(lowerCasedQuery);
        if (!isTitleMatch && !isDescriptionMatch) return null;
        highlighted[item.id] = {};
        if (isTitleMatch) {
          const titleParts = [];
          const index = lowerCasedTitle.indexOf(lowerCasedQuery);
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
          const index = lowerCasedDescription.indexOf(lowerCasedQuery);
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
      .sort((left, right) => right!.score - left!.score)
      .map((item) => item!.item)
      .slice(0, limit),
    highlighted,
  };
};
