import { TagInputSuggestionList } from "../PromptTagsInputElements.jsx";
import { joinClassNames } from "../../../shared/utils/joinClassNames.js";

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
}) {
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
          className={joinClassNames(
            "truncate p-2 cursor-pointer",
            highlightedIndex === index
              ? "bg-blue-500 text-white"
              : "hover:bg-blue-100 dark:hover:bg-blue-900",
          )}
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
          className={joinClassNames(
            "truncate p-2 cursor-pointer",
            highlightedIndex === items.length
              ? "bg-blue-500 text-white"
              : "hover:bg-blue-100 dark:hover:bg-blue-900",
          )}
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
