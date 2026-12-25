import { highlightMatches } from "../../../shared/ui/highlightMatches.jsx";

/** Marks the searched text inside the titles and excerpts that `searchChats` found. */
export function highlightChatMatches({ searchRegex, highlighted, ...results }) {
  const highlight = (text) =>
    text === undefined ? undefined : highlightMatches(text, searchRegex);
  return {
    ...results,
    highlighted: Object.fromEntries(
      Object.entries(highlighted).map(([chatID, match]) => [
        chatID,
        { title: highlight(match.title), preview: highlight(match.preview) },
      ]),
    ),
  };
}
