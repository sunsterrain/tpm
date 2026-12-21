import "react/jsx-runtime";
import { useLingui } from "@lingui/react";
import * as React from "react";
import { uuidv4 } from "../state/UuidUtilities.jsx";
function i(...e) {
  return e.filter(Boolean).join(" ");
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
  "data-element-id": x = "tag-input-text-input",
}) => {
  let { _: m } = useLingui(),
    f =
      placeholder ??
      m({
        id: "ENWqZw",
      }),
    w =
      newTagText ??
      m({
        id: "uFQF6u",
      }),
    [b, j] = React.useState(""),
    [k, v] = React.useState(false),
    [y, C] = React.useState(-1),
    inputRef = React.useRef(null),
    ulRef = React.useRef(null),
    M = React.useMemo(
      () =>
        b.trim()
          ? suggestions
              .filter((e) => !tags.find((t) => t.name === e.name))
              .filter((e) => e.name.toLowerCase().includes(b.toLowerCase()))
              .slice(0, 10)
          : suggestions,
      [b, tags, suggestions],
    ),
    D = React.useMemo(
      () =>
        !!allowNew &&
        !!b.trim() &&
        !suggestions.some((e) => e.name.toLowerCase() === b.toLowerCase()),
      [b, allowNew, suggestions],
    );
  React.useEffect(() => {
    autoFocus && inputRef.current && inputRef.current.focus();
  }, [autoFocus]);
  React.useEffect(() => {
    let e = (e) => {
      ulRef.current &&
        !ulRef.current.contains(e.target) &&
        inputRef.current &&
        !inputRef.current.contains(e.target) &&
        v(false);
    };
    document.addEventListener("mousedown", e);
    return () => {
      document.removeEventListener("mousedown", e);
    };
  }, []);
  let W = (e) => {
      if ("string" == typeof e) {
        let t = e.trim();
        if (!t) return;
        e = {
          id: "tag-" + uuidv4(),
          name: t,
        };
      }
      if (
        !tags.find(
          (t) => t.id === e.id || t.name.toLowerCase() === e.name.toLowerCase(),
        )
      ) {
        setTags([...tags, e]);
        j("");
        C(-1);
        setTimeout(() => {
          inputRef.current?.focus();
        }, 0);
      }
    },
    A = (e) => {
      setTags(tags.filter((t, s) => s !== e));
    };
  React.useEffect(() => {
    y > -1 &&
      document
        .querySelector("#tag-suggestions > li[aria-selected=true]")
        ?.scrollIntoView({
          block: "nearest",
        });
  }, [y]);
  return (
    <div data-element-id="add-new-prompt-tags-input" className={className}>
      <div className="w-full">
        {tags.length ? (
          <div className="flex flex-wrap gap-2 w-full mb-2">
            {tags.map((e, s) => (
              <div
                data-element-id="tag-input-tag-item"
                data-element-key={e.id}
                className="border border-gray-300 dark:border-gray-500 rounded-md px-2 py-0.5 flex items-center gap-2 hover:border-blue-500 dark:hover:border-blue-500 group cursor-pointer"
                onClick={() => {
                  j(e.name);
                  A(s);
                  inputRef.current?.focus();
                }}
                title={m({
                  id: "cwMTjO",
                })}
                key={e.id}
              >
                <span>{e.name}</span>
                <button
                  data-element-id="tag-input-tag-delete-button"
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    A(s);
                  }}
                  className="text-gray-500 hover:text-red-500 focus:text-red-500 focus:outline-none"
                  aria-label={m({
                    id: "w61W3L",
                    values: {
                      0: e.name,
                    },
                  })}
                >
                  ✕
                </button>
              </div>
            ))}
          </div>
        ) : null}
        <div className="relative w-full">
          <input
            data-element-id={x}
            ref={inputRef}
            type="text"
            value={b}
            onChange={(e) => {
              let value = e.target.value;
              j(value);
              if (value.trim()) {
                v(true);
                C(-1);
              }
            }}
            onKeyDown={(e) => {
              if ("Escape" === e.key) {
                v(false);
                C(-1);
                return;
              }
              if ("Enter" === e.key) {
                e.preventDefault();
                y >= 0 && M[y] ? W(M[y]) : D && W(b);
                return;
              }
              if (
                "Backspace" === e.key &&
                !b &&
                allowBackspace &&
                tags.length > 0
              )
                return void A(tags.length - 1);
              !k && M.length > 0 && v(true);
              if ("ArrowDown" === e.key) {
                e.preventDefault();
                let t = M.length + (D ? 0 : -1);
                C((e) => (e < t ? e + 1 : 0));
              }
              if ("ArrowUp" === e.key) {
                e.preventDefault();
                let t = M.length + (D ? 0 : -1);
                C((e) => (e > 0 ? e - 1 : t));
              }
            }}
            onFocus={() => {
              v(true);
            }}
            placeholder={f}
            className={i(
              "w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 text-base leading-6 focus:outline-none focus:ring-blue-500 focus:border-blue-500 transition duration-150 ease-in-out dark:bg-zinc-700 dark:border-gray-500 dark:focus:border-blue-500",
              inputClassName,
            )}
            aria-label={f}
            aria-autocomplete="list"
            aria-controls="tag-suggestions"
          />
          {k && (M.length > 0 || D) && (
            <ul
              data-element-id="tag-input-suggestion-list"
              ref={ulRef}
              id="tag-suggestions"
              className="z-10 mt-1 absolute top-full start-0 w-full bg-white dark:bg-zinc-900 border border-gray-200 dark:border-gray-600 shadow-lg rounded-lg overflow-hidden text-black dark:text-white font-medium max-h-60 overflow-y-auto"
              role="listbox"
            >
              {M.map((e, s) => (
                <li
                  data-element-id="tag-input-suggestion-item"
                  data-element-key={e.id}
                  className={i(
                    "truncate p-2 cursor-pointer",
                    y === s
                      ? "bg-blue-500 text-white"
                      : "hover:bg-blue-100 dark:hover:bg-blue-900",
                  )}
                  onClick={() => {
                    W(e);
                    v(false);
                  }}
                  onMouseEnter={() => C(s)}
                  role="option"
                  aria-selected={y === s}
                  key={e.id}
                >
                  {e.name}
                </li>
              ))}
              {D && (
                <li
                  data-element-id="tag-input-new-tag-item"
                  className={i(
                    "truncate p-2 cursor-pointer",
                    y === M.length
                      ? "bg-blue-500 text-white"
                      : "hover:bg-blue-100 dark:hover:bg-blue-900",
                  )}
                  onClick={() => {
                    W(b);
                    v(false);
                  }}
                  onMouseEnter={() => C(M.length)}
                  role="option"
                  aria-selected={y === M.length}
                >
                  <span className="opacity-70">{w}</span> {b}
                </li>
              )}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
};
export { PromptTagsInput };
