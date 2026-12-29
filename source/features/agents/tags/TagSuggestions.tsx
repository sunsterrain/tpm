import { Text } from "../../../shared/ui/Text.tsx";
import { Box } from "../../../shared/ui/Box.tsx";
import { TagInputSuggestionList } from "../PromptTagsInputElements.tsx";
import type { Dispatch, RefObject, SetStateAction } from "react";

interface TagSuggestionsProps {
  ulRef: RefObject<any>;
  items: { id: string; name: string }[];
  highlightedIndex: number;
  addTag: (text: { id: string; name: string } | string) => void;
  setShowSuggestions: Dispatch<SetStateAction<boolean>>;
  setHighlightedIndex: Dispatch<SetStateAction<number>>;
  canCreateTag: boolean;
  tagName: string;
  resolvedNewTagText: string;
}

/** Matching tags, and the choice to create a new one. */
export function TagSuggestions({
  ulRef,
  items,
  highlightedIndex,
  addTag,
  setShowSuggestions,
  setHighlightedIndex,
  canCreateTag,
  tagName,
  resolvedNewTagText,
}: TagSuggestionsProps) {
  return (
    <TagInputSuggestionList
      data-element-id="tag-input-suggestion-list"
      ref={ulRef}
      id="tag-suggestions"
      role="listbox"
    >
      {items.map((item, index) => (
        <Box
          as="li"
          data-element-id="tag-input-suggestion-item"
          data-element-key={item.id}
          padding="2"
          truncate
          cursor="pointer"
          tone={highlightedIndex === index ? "white" : undefined}
          fill={highlightedIndex === index ? "blue-500" : undefined}
          hoverFill={highlightedIndex === index ? undefined : "blue-100 | blue-900"}
          onClick={() => {
            addTag(item);
            setShowSuggestions(false);
          }}
          onMouseEnter={() => setHighlightedIndex(index)}
          role="option"
          aria-selected={highlightedIndex === index}
          key={item.id}
        >
          {item.name}
        </Box>
      ))}
      {canCreateTag && (
        <Box
          as="li"
          data-element-id="tag-input-new-tag-item"
          padding="2"
          truncate
          cursor="pointer"
          tone={highlightedIndex === items.length ? "white" : undefined}
          fill={highlightedIndex === items.length ? "blue-500" : undefined}
          hoverFill={highlightedIndex === items.length ? undefined : "blue-100 | blue-900"}
          onClick={() => {
            addTag(tagName);
            setShowSuggestions(false);
          }}
          onMouseEnter={() => setHighlightedIndex(items.length)}
          role="option"
          aria-selected={highlightedIndex === items.length}
        >
          <Text opacity="70">{resolvedNewTagText}</Text> {tagName}
        </Box>
      )}
    </TagInputSuggestionList>
  );
}
