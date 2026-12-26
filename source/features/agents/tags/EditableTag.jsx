import { Button } from "../../../shared/ui/Button.jsx";
import { TagInputTagItem } from "../PromptTagsInputElements.jsx";

export function EditableTag({ tag, setTagName, updateTags, index, inputRef, _ }) {
  return (
    <TagInputTagItem
      data-element-id="tag-input-tag-item"
      data-element-key={tag.id}
      onClick={() => {
        setTagName(tag.name);
        updateTags(index);
        inputRef.current?.focus();
      }}
      title={_({
        id: "cwMTjO" /* Click to edit */,
      })}
    >
      <span>{tag.name}</span>
      <Button
        data-element-id="tag-input-tag-delete-button"
        type="button"
        onClick={(event) => {
          event.stopPropagation();
          updateTags(index);
        }}
        tone="captionGray"
        focusOutline="none"
        className="hover:text-red-500 focus:text-red-500"
        aria-label={_({
          id: "w61W3L" /* Remove {0} */,
          values: {
            0: tag.name,
          },
        })}
      >
        ✕
      </Button>
    </TagInputTagItem>
  );
}
