import { useLingui } from "@lingui/react";
import { useEffect, useMemo, useRef, useState } from "react";
import { v4 as uuidv4 } from "uuid";
import { Stack } from "../components/ui/Stack.jsx";
import { Row } from "../components/ui/Row.jsx";
import { WrappingRow } from "../components/ui/WrappingRow.jsx";
import { joinClassNames } from "../ui/joinClassNames.jsx";
import { Field } from "../components/ui/Field.jsx";
import { List } from "../components/ui/List.jsx";
const PromptTagsInput = ({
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
  const placeholder2 =
    placeholder ??
    _({
      id: "ENWqZw" /* Enter new tag */,
    });
  const newTagText2 =
    newTagText ??
    _({
      id: "uFQF6u" /* Create new tag: */,
    });
  const [tagName, setTagName] = useState("");
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [state, setState] = useState(-1);
  const inputRef = useRef(null);
  const ulRef = useRef(null);
  const items = useMemo(
    () =>
      tagName.trim()
        ? suggestions
            .filter(
              (suggestion) => !tags.find((tag) => tag.name === suggestion.name),
            )
            .filter((suggestion) =>
              suggestion.name.toLowerCase().includes(tagName.toLowerCase()),
            )
            .slice(0, 10)
        : suggestions,
    [tagName, tags, suggestions],
  );
  const canCreateTag = useMemo(
    () =>
      !!allowNew &&
      !!tagName.trim() &&
      !suggestions.some(
        (suggestion) => suggestion.name.toLowerCase() === tagName.toLowerCase(),
      ),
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
      !tags.find(
        (tag) =>
          tag.id === text.id ||
          tag.name.toLowerCase() === text.name.toLowerCase(),
      )
    ) {
      setTags([...tags, text]);
      setTagName("");
      setState(-1);
      setTimeout(() => {
        inputRef.current?.focus();
      }, 0);
    }
  };
  const updateTags = (removedIndex) => {
    setTags(tags.filter((tag, index) => index !== removedIndex));
  };
  useEffect(() => {
    if (state > -1) {
      document
        .querySelector("#tag-suggestions > li[aria-selected=true]")
        ?.scrollIntoView({
          block: "nearest",
        });
    }
  }, [state]);
  return (
    <div data-element-id="add-new-prompt-tags-input" className={className}>
      <Stack fullWidth>
        {tags.length ? (
          <WrappingRow gap="2" fullWidth mb="2">
            {tags.map((tag, index) => (
              <Row
                data-element-id="tag-input-tag-item"
                data-element-key={tag.id}
                bordered
                line="medium"
                className="dark:border-gray-500"
                rounded="md"
                px="2"
                py="0.5"
                gap="2"
                extraClassName="hover:border-blue-500 dark:hover:border-blue-500"
                group
                cursor="pointer"
                onClick={() => {
                  setTagName(tag.name);
                  updateTags(index);
                  inputRef.current?.focus();
                }}
                title={_({
                  id: "cwMTjO" /* Click to edit */,
                })}
                key={tag.id}
              >
                <span>{tag.name}</span>
                <button
                  data-element-id="tag-input-tag-delete-button"
                  type="button"
                  onClick={(event) => {
                    event.stopPropagation();
                    updateTags(index);
                  }}
                  className="text-gray-500 hover:text-red-500 focus:text-red-500 focus:outline-none"
                  aria-label={_({
                    id: "w61W3L" /* Remove {0} */,
                    values: {
                      0: tag.name,
                    },
                  })}
                >
                  ✕
                </button>
              </Row>
            ))}
          </WrappingRow>
        ) : null}
        <Stack position="relative" fullWidth>
          <Field
            data-element-id={inputElementID}
            ref={inputRef}
            type="text"
            value={tagName}
            onChange={(event) => {
              const inputValue = event.target.value;
              setTagName(inputValue);
              if (inputValue.trim()) {
                setShowSuggestions(true);
                setState(-1);
              }
            }}
            onKeyDown={(event) => {
              if (event.key === "Escape") {
                setShowSuggestions(false);
                setState(-1);
                return;
              }
              if (event.key === "Enter") {
                event.preventDefault();
                if (state >= 0 && items[state]) {
                  addTag(items[state]);
                } else if (canCreateTag) {
                  addTag(tagName);
                }
                return;
              }
              if (
                event.key === "Backspace" &&
                !tagName &&
                allowBackspace &&
                tags.length > 0
              ) {
                updateTags(tags.length - 1);
                return;
              }
              if (!showSuggestions && items.length > 0) {
                setShowSuggestions(true);
              }
              if (event.key === "ArrowDown") {
                event.preventDefault();
                const amount = items.length + (canCreateTag ? 0 : -1);
                setState((previousState) =>
                  previousState < amount ? previousState + 1 : 0,
                );
              }
              if (event.key === "ArrowUp") {
                event.preventDefault();
                const amount = items.length + (canCreateTag ? 0 : -1);
                setState((previousState) =>
                  previousState > 0 ? previousState - 1 : amount,
                );
              }
            }}
            onFocus={() => {
              setShowSuggestions(true);
            }}
            placeholder={placeholder2}
            variant="raisedLight"
            scale="roomy"
            layout="animated"
            rounded="md"
            focusLineDark="blue"
            className={joinClassNames("dark:border-gray-500", inputClassName)}
            aria-label={placeholder2}
            aria-autocomplete="list"
            aria-controls="tag-suggestions"
          />
          {showSuggestions && (items.length > 0 || canCreateTag) && (
            <List
              data-element-id="tag-input-suggestion-list"
              ref={ulRef}
              id="tag-suggestions"
              tone="black"
              line="grayMid"
              fill="page"
              fullWidth
              position="absolute"
              rounded="lg"
              weight="medium"
              mt="1"
              overflow="hidden"
              bordered
              layer="10"
              edges="start"
              shadow="lg"
              scroll="y"
              className="top-full max-h-60"
              role="listbox"
            >
              {items.map((item, index) => (
                <li
                  data-element-id="tag-input-suggestion-item"
                  data-element-key={item.id}
                  className={joinClassNames(
                    "truncate p-2 cursor-pointer",
                    state === index
                      ? "bg-blue-500 text-white"
                      : "hover:bg-blue-100 dark:hover:bg-blue-900",
                  )}
                  onClick={() => {
                    addTag(item);
                    setShowSuggestions(false);
                  }}
                  onMouseEnter={() => setState(index)}
                  role="option"
                  aria-selected={state === index}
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
                    state === items.length
                      ? "bg-blue-500 text-white"
                      : "hover:bg-blue-100 dark:hover:bg-blue-900",
                  )}
                  onClick={() => {
                    addTag(tagName);
                    setShowSuggestions(false);
                  }}
                  onMouseEnter={() => setState(items.length)}
                  role="option"
                  aria-selected={state === items.length}
                >
                  <span className="opacity-70">{newTagText2}</span> {tagName}
                </li>
              )}
            </List>
          )}
        </Stack>
      </Stack>
    </div>
  );
};
export { PromptTagsInput };
