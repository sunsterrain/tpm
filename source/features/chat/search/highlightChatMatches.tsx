import { highlightMatches } from "../../../shared/ui/highlightMatches.tsx";

interface HighlightChatMatchesInput {
  searchRegex: any;
  highlighted: ArrayLike<unknown> | Record<string, unknown>;
}

/** Marks the searched text inside the titles and excerpts that `searchChats` found. */
export function highlightChatMatches({
  searchRegex,
  highlighted,
  ...results
}: HighlightChatMatchesInput): any {
  const highlight = (text: string) =>
    text === undefined ? undefined : highlightMatches(text, searchRegex);
  return {
    ...results,
    highlighted: Object.fromEntries(
      Object.entries(highlighted).map(([chatID, match]: any) => [
        chatID,
        { title: highlight(match.title), preview: highlight(match.preview) },
      ]),
    ),
  };
}
