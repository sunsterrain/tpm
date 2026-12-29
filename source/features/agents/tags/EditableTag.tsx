import type { Translate } from "../../../shared/types";
import { Button } from "../../../shared/ui/Button.tsx";
import { TagInputTagItem } from "../PromptTagsInputElements.tsx";
import type { Dispatch, RefObject, SetStateAction } from "react";

interface EditableTagProps {
  tag: any;
  setTagName: Dispatch<SetStateAction<string>>;
  updateTags: (removedIndex: number) => void;
  index: number;
  inputRef: RefObject<HTMLElement | null>;
  _: Translate;
}

export function EditableTag({ tag, setTagName, updateTags, index, inputRef, _ }: EditableTagProps) {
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
