import { useLingui } from "@lingui/react";
import { useEffect, useMemo, useRef, useState } from "react";
import { v4 as uuidv4 } from "uuid";
import { Stack } from "../../shared/ui/Stack.jsx";
import { WrappingRow } from "../../shared/ui/WrappingRow.jsx";
import { joinClassNames } from "../../shared/utils/joinClassNames.js";
import { RoomyTextField } from "./ui/RoomyTextField.jsx";
import { EditableTag } from "./tags/EditableTag.jsx";
import { TagSuggestions } from "./tags/TagSuggestions.jsx";

export const PromptTagsInput = ({
  suggestions = [],
  tags,
  setTags,
  placeholder,
  allowNew = true,
  className,
  inputClassName,
  autoFocus,
  newTagText,
  allowBackspace = true,
  "data-element-id": inputElementID = "tag-input-text-input",
}) => {
  const { _ } = useLingui();
  const resolvedPlaceholder =
    placeholder ??
    _({
      id: "ENWqZw" /* Enter new tag */,
    });
  const resolvedNewTagText =
    newTagText ??
    _({
      id: "uFQF6u" /* Create new tag: */,
    });
  const [tagName, setTagName] = useState("");
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [highlightedIndex, setHighlightedIndex] = useState(-1);
  const inputRef = useRef(null);
  const ulRef = useRef(null);
  const items = useMemo(
    () =>
      tagName.trim()
        ? suggestions
            .filter((suggestion) => !tags.find((tag) => tag.name === suggestion.name))
            .filter((suggestion) => suggestion.name.toLowerCase().includes(tagName.toLowerCase()))
            .slice(0, 10)
        : suggestions,
    [tagName, tags, suggestions],
  );
  const canCreateTag = useMemo(
    () =>
      !!allowNew &&
      !!tagName.trim() &&
      !suggestions.some((suggestion) => suggestion.name.toLowerCase() === tagName.toLowerCase()),
    [tagName, allowNew, suggestions],
  );
  useEffect(() => {
    if (autoFocus && inputRef.current) {
      inputRef.current.focus();
    }
  }, [autoFocus]);
  useEffect(() => {
    const handleMousedown = (event) => {
      if (
        ulRef.current &&
        !ulRef.current.contains(event.target) &&
        inputRef.current &&
        !inputRef.current.contains(event.target)
      ) {
        setShowSuggestions(false);
      }
    };
    document.addEventListener("mousedown", handleMousedown);
    return () => {
      document.removeEventListener("mousedown", handleMousedown);
    };
  }, []);
  const addTag = (text) => {
    if (typeof text == "string") {
      const trimmed = text.trim();
      if (!trimmed) return;
      text = {
        id: "tag-" + uuidv4(),
        name: trimmed,
      };
    }
    if (
      !tags.find((tag) => tag.id === text.id || tag.name.toLowerCase() === text.name.toLowerCase())
    ) {
      setTags([...tags, text]);
      setTagName("");
      setHighlightedIndex(-1);
      setTimeout(() => {
        inputRef.current?.focus();
      }, 0);
    }
  };
  const updateTags = (removedIndex) => {
    setTags(tags.filter((tag, index) => index !== removedIndex));
  };
  useEffect(() => {
    if (highlightedIndex > -1) {
      document.querySelector("#tag-suggestions > li[aria-selected=true]")?.scrollIntoView({
        block: "nearest",
      });
    }
  }, [highlightedIndex]);
  return (
    <div data-element-id="add-new-prompt-tags-input" className={className}>
      <Stack fullWidth>
        {tags.length ? (
          <WrappingRow gap="2" fullWidth mb="2">
            {tags.map((tag, index) => (
              <EditableTag
                key={tag.id}
                tag={tag}
                setTagName={setTagName}
                updateTags={updateTags}
                index={index}
                inputRef={inputRef}
                _={_}
              />
            ))}
          </WrappingRow>
        ) : null}
        <Stack position="relative" fullWidth>
          <RoomyTextField
            data-element-id={inputElementID}
            ref={inputRef}
            type="text"
            value={tagName}
            onChange={(event) => {
              const inputValue = event.target.value;
              setTagName(inputValue);
              if (inputValue.trim()) {
                setShowSuggestions(true);
                setHighlightedIndex(-1);
              }
            }}
            onKeyDown={(event) => {
              if (event.key === "Escape") {
                setShowSuggestions(false);
                setHighlightedIndex(-1);
                return;
              }
              if (event.key === "Enter") {
                event.preventDefault();
                if (highlightedIndex >= 0 && items[highlightedIndex]) {
                  addTag(items[highlightedIndex]);
                } else if (canCreateTag) {
                  addTag(tagName);
                }
                return;
              }
              if (event.key === "Backspace" && !tagName && allowBackspace && tags.length > 0) {
                updateTags(tags.length - 1);
                return;
              }
              if (!showSuggestions && items.length > 0) {
                setShowSuggestions(true);
              }
              if (event.key === "ArrowDown") {
                event.preventDefault();
                const lastIndex = items.length + (canCreateTag ? 0 : -1);
                setHighlightedIndex((previousState) =>
                  previousState < lastIndex ? previousState + 1 : 0,
                );
              }
              if (event.key === "ArrowUp") {
                event.preventDefault();
                const lastIndex = items.length + (canCreateTag ? 0 : -1);
                setHighlightedIndex((previousState) =>
                  previousState > 0 ? previousState - 1 : lastIndex,
                );
              }
            }}
            onFocus={() => {
              setShowSuggestions(true);
            }}
            placeholder={resolvedPlaceholder}
            className={joinClassNames("dark:border-gray-500", inputClassName)}
            aria-label={resolvedPlaceholder}
            aria-autocomplete="list"
            aria-controls="tag-suggestions"
          />
          {showSuggestions && (items.length > 0 || canCreateTag) && (
            <TagSuggestions
              ulRef={ulRef}
              items={items}
              highlightedIndex={highlightedIndex}
              addTag={addTag}
              setShowSuggestions={setShowSuggestions}
              setHighlightedIndex={setHighlightedIndex}
              canCreateTag={canCreateTag}
              tagName={tagName}
              resolvedNewTagText={resolvedNewTagText}
            />
          )}
        </Stack>
      </Stack>
    </div>
  );
};
