import "react/jsx-runtime";
import { useLingui } from "@lingui/react";
import * as React from "react";
import { uuidv4 } from "../state/UuidUtilities.jsx";
import { TagInputTagItem } from "../components/layout/TagInputTagItem.jsx";
import { TagInputTagDeleteButton } from "../components/buttons/TagInputTagDeleteButton.jsx";
import { TagInputSuggestionList } from "../components/layout/TagInputSuggestionList.jsx";
function callback(...args) {
  return args.filter(Boolean).join(" ");
}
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
  "data-element-id": value2 = "tag-input-text-input",
}) => {
  let { _: _ } = useLingui(),
    value3 =
      placeholder ??
      _({
        id: "ENWqZw",
      }),
    value4 =
      newTagText ??
      _({
        id: "uFQF6u",
      }),
    [value5, setValue5] = React.useState(""),
    [flag, setFlag] = React.useState(false),
    [state, setState] = React.useState(-1),
    inputRef = React.useRef(null),
    ulRef = React.useRef(null),
    items = React.useMemo(
      () =>
        value5.trim()
          ? suggestions
              .filter(
                (suggestion) =>
                  !tags.find((tag) => tag.name === suggestion.name),
              )
              .filter((item) =>
                item.name.toLowerCase().includes(value5.toLowerCase()),
              )
              .slice(0, 10)
          : suggestions,
      [value5, tags, suggestions],
    ),
    value6 = React.useMemo(
      () =>
        !!allowNew &&
        !!value5.trim() &&
        !suggestions.some(
          (suggestion) =>
            suggestion.name.toLowerCase() === value5.toLowerCase(),
        ),
      [value5, allowNew, suggestions],
    );
  React.useEffect(() => {
    autoFocus && inputRef.current && inputRef.current.focus();
  }, [autoFocus]);
  React.useEffect(() => {
    let handleMousedown = (event) => {
      ulRef.current &&
        !ulRef.current.contains(event.target) &&
        inputRef.current &&
        !inputRef.current.contains(event.target) &&
        setFlag(false);
    };
    document.addEventListener("mousedown", handleMousedown);
    return () => {
      document.removeEventListener("mousedown", handleMousedown);
    };
  }, []);
  let callback2 = (text) => {
      if ("string" == typeof text) {
        let trimmed = text.trim();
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
        setValue5("");
        setState(-1);
        setTimeout(() => {
          inputRef.current?.focus();
        }, 0);
      }
    },
    callback3 = (value) => {
      setTags(tags.filter((tag, index) => index !== value));
    };
  React.useEffect(() => {
    state > -1 &&
      document
        .querySelector("#tag-suggestions > li[aria-selected=true]")
        ?.scrollIntoView({
          block: "nearest",
        });
  }, [state]);
  return (
    <div data-element-id="add-new-prompt-tags-input" className={className}>
      <div className="w-full">
        {tags.length ? (
          <div className="flex flex-wrap gap-2 w-full mb-2">
            {tags.map((tag, index) => (
              <TagInputTagItem
                data-element-key={tag.id}
                onClick={() => {
                  setValue5(tag.name);
                  callback3(index);
                  inputRef.current?.focus();
                }}
                title={_({
                  id: "cwMTjO",
                })}
                key={tag.id}
              >
                <span>{tag.name}</span>
                <TagInputTagDeleteButton
                  type="button"
                  onClick={(event) => {
                    event.stopPropagation();
                    callback3(index);
                  }}
                  aria-label={_({
                    id: "w61W3L",
                    values: {
                      0: tag.name,
                    },
                  })}
                >
                  ✕
                </TagInputTagDeleteButton>
              </TagInputTagItem>
            ))}
          </div>
        ) : null}
        <div className="relative w-full">
          <input
            data-element-id={value2}
            ref={inputRef}
            type="text"
            value={value5}
            onChange={(event) => {
              let value = event.target.value;
              setValue5(value);
              if (value.trim()) {
                setFlag(true);
                setState(-1);
              }
            }}
            onKeyDown={(event) => {
              if ("Escape" === event.key) {
                setFlag(false);
                setState(-1);
                return;
              }
              if ("Enter" === event.key) {
                event.preventDefault();
                state >= 0 && items[state]
                  ? callback2(items[state])
                  : value6 && callback2(value5);
                return;
              }
              if (
                "Backspace" === event.key &&
                !value5 &&
                allowBackspace &&
                tags.length > 0
              )
                return void callback3(tags.length - 1);
              !flag && items.length > 0 && setFlag(true);
              if ("ArrowDown" === event.key) {
                event.preventDefault();
                let amount = items.length + (value6 ? 0 : -1);
                setState((previousState) =>
                  previousState < amount ? previousState + 1 : 0,
                );
              }
              if ("ArrowUp" === event.key) {
                event.preventDefault();
                let amount = items.length + (value6 ? 0 : -1);
                setState((previousState) =>
                  previousState > 0 ? previousState - 1 : amount,
                );
              }
            }}
            onFocus={() => {
              setFlag(true);
            }}
            placeholder={value3}
            className={callback(
              "w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 text-base leading-6 focus:outline-none focus:ring-blue-500 focus:border-blue-500 transition duration-150 ease-in-out dark:bg-zinc-700 dark:border-gray-500 dark:focus:border-blue-500",
              inputClassName,
            )}
            aria-label={value3}
            aria-autocomplete="list"
            aria-controls="tag-suggestions"
          />
          {flag && (items.length > 0 || value6) && (
            <TagInputSuggestionList
              ref={ulRef}
              id="tag-suggestions"
              role="listbox"
            >
              {items.map((item, index) => (
                <li
                  data-element-id="tag-input-suggestion-item"
                  data-element-key={item.id}
                  className={callback(
                    "truncate p-2 cursor-pointer",
                    state === index
                      ? "bg-blue-500 text-white"
                      : "hover:bg-blue-100 dark:hover:bg-blue-900",
                  )}
                  onClick={() => {
                    callback2(item);
                    setFlag(false);
                  }}
                  onMouseEnter={() => setState(index)}
                  role="option"
                  aria-selected={state === index}
                  key={item.id}
                >
                  {item.name}
                </li>
              ))}
              {value6 && (
                <li
                  data-element-id="tag-input-new-tag-item"
                  className={callback(
                    "truncate p-2 cursor-pointer",
                    state === items.length
                      ? "bg-blue-500 text-white"
                      : "hover:bg-blue-100 dark:hover:bg-blue-900",
                  )}
                  onClick={() => {
                    callback2(value5);
                    setFlag(false);
                  }}
                  onMouseEnter={() => setState(items.length)}
                  role="option"
                  aria-selected={state === items.length}
                >
                  <span className="opacity-70">{value4}</span> {value5}
                </li>
              )}
            </TagInputSuggestionList>
          )}
        </div>
      </div>
    </div>
  );
};
export { PromptTagsInput };
