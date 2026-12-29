import type { ComponentProps, Dispatch, RefObject, SetStateAction } from "react";

import type { Translate } from "../../../shared/types";
import { Button } from "../../../shared/ui/Button.tsx";

interface EditableTagProps {
  tag: any;
  setTagName: Dispatch<SetStateAction<string>>;
  updateTags: (removedIndex: number) => void;
  index: number;
  inputRef: RefObject<HTMLElement | null>;
  translate: Translate;
}

export function EditableTag({
  tag,
  setTagName,
  updateTags,
  index,
  inputRef,
  translate,
}: EditableTagProps) {
  return (
    <TagInputTagItem
      data-element-id="tag-input-tag-item"
      data-element-key={tag.id}
      onClick={() => {
        setTagName(tag.name);
        updateTags(index);
        inputRef.current?.focus();
      }}
      title={translate("Click to edit")}
    >
      <span>{tag.name}</span>
      <Button
        data-element-id="tag-input-tag-delete-button"
        type="button"
        onClick={(event) => {
          event.stopPropagation();
          updateTags(index);
        }}
        className="text-gray-500 focus:outline-none hover:text-red-500 focus:text-red-500"
        aria-label={translate("Remove {0}", {
          0: tag.name,
        })}
      >
        ✕
      </Button>
    </TagInputTagItem>
  );
}

function TagInputTagItem(props: ComponentProps<"div">) {
  return (
    <div
      className="flex items-center border border-gray-300 dark:border-gray-500 rounded-md px-2 py-0.5 gap-2 hover:border-blue-500 dark:hover:border-blue-500 group cursor-pointer"
      {...props}
    />
  );
}
