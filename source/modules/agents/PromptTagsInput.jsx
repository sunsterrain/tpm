import "react/jsx-runtime";
import { useLingui } from "@lingui/react";
import * as React from "react";
import { v4 as uuidv4 } from "uuid";
import { Stack } from "../components/ui/Stack.jsx";
import { Row } from "../components/ui/Row.jsx";
import { WrappingRow } from "../components/ui/WrappingRow.jsx";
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
      if (typeof text == "string") {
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
      <Stack fullWidth>
        {tags.length ? (
          <WrappingRow gap="2" fullWidth mb="2">
            {tags.map((tag, index) => (
              <Row
                data-element-id="tag-input-tag-item"
                data-element-key={tag.id}
                bordered
                className="border-gray-300 dark:border-gray-500"
                rounded="md"
                px="2"
                py="0.5"
                gap="2"
                extraClassName="hover:border-blue-500 dark:hover:border-blue-500"
                group
                cursor="pointer"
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
                <button
                  data-element-id="tag-input-tag-delete-button"
                  type="button"
                  onClick={(event) => {
                    event.stopPropagation();
                    callback3(index);
                  }}
                  className="text-gray-500 hover:text-red-500 focus:text-red-500 focus:outline-none"
                  aria-label={_({
                    id: "w61W3L",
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
              if (event.key === "Escape") {
                setFlag(false);
                setState(-1);
                return;
              }
              if (event.key === "Enter") {
                event.preventDefault();
                state >= 0 && items[state]
                  ? callback2(items[state])
                  : value6 && callback2(value5);
                return;
              }
              if (
                event.key === "Backspace" &&
                !value5 &&
                allowBackspace &&
                tags.length > 0
              )
                return void callback3(tags.length - 1);
              !flag && items.length > 0 && setFlag(true);
              if (event.key === "ArrowDown") {
                event.preventDefault();
                let amount = items.length + (value6 ? 0 : -1);
                setState((previousState) =>
                  previousState < amount ? previousState + 1 : 0,
                );
              }
              if (event.key === "ArrowUp") {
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
            <ul
              data-element-id="tag-input-suggestion-list"
              ref={ulRef}
              id="tag-suggestions"
              className="z-10 mt-1 absolute top-full start-0 w-full bg-white dark:bg-zinc-900 border border-gray-200 dark:border-gray-600 shadow-lg rounded-lg overflow-hidden text-black dark:text-white font-medium max-h-60 overflow-y-auto"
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
            </ul>
          )}
        </Stack>
      </Stack>
    </div>
  );
};
export { PromptTagsInput };
