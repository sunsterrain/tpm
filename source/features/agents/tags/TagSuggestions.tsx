import type { ComponentProps, Dispatch, RefObject, SetStateAction } from "react";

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
        <li
          data-element-id="tag-input-suggestion-item"
          data-element-key={item.id}
          className={`p-2 truncate cursor-pointer ${highlightedIndex === index ? "text-white" : ""} ${highlightedIndex === index ? "bg-blue-500" : ""} ${highlightedIndex === index ? "" : "hover:bg-blue-100 dark:hover:bg-blue-900"}`}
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
        </li>
      ))}
      {canCreateTag && (
        <li
          data-element-id="tag-input-new-tag-item"
          className={`p-2 truncate cursor-pointer ${highlightedIndex === items.length ? "text-white" : ""} ${highlightedIndex === items.length ? "bg-blue-500" : ""} ${highlightedIndex === items.length ? "" : "hover:bg-blue-100 dark:hover:bg-blue-900"}`}
          onClick={() => {
            addTag(tagName);
            setShowSuggestions(false);
          }}
          onMouseEnter={() => setHighlightedIndex(items.length)}
          role="option"
          aria-selected={highlightedIndex === items.length}
        >
          <span className="opacity-70">{resolvedNewTagText}</span> {tagName}
        </li>
      )}
    </TagInputSuggestionList>
  );
}

function TagInputSuggestionList(props: ComponentProps<"ul">) {
  return (
    <ul
      className="text-black dark:text-white border-gray-200 dark:border-gray-600 bg-white dark:bg-zinc-900 w-full absolute rounded-lg font-medium mt-1 overflow-hidden border z-10 start-0 shadow-lg overflow-y-auto top-full max-h-60"
      {...props}
    />
  );
}
