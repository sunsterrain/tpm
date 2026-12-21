import { joinClassNames2 } from "../ChatPage.jsx";
import { ModelAndProviderIcons } from "../providers/ModelAndProviderIcons.jsx";
import { filterByTitleSearch } from "../ChatUtilities.jsx";
import { useLingui, Trans } from "@lingui/react";
import * as React from "react";
import { Stack2 } from "../components/layout/Stack.jsx";
import { ModelPickerModelItem } from "../components/buttons/ModelPickerModelItem.jsx";
export function ModelSearchInputView({
  onSelected,
  allModels,
  disabled,
  size = "medium",
}) {
  let { _: _ } = useLingui(),
    [text, setText] = React.useState(""),
    items = React.useMemo(
      () => filterByTitleSearch(allModels, text),
      [text, allModels],
    );
  return (
    <Stack2>
      <div className="flex relative w-full">
        <input
          data-element-id="model-search-input"
          disabled={disabled || 0 === allModels.length}
          onChange={(event) => setText(event.target.value)}
          placeholder={_({
            id: "cxgWdM",
          })}
          className={joinClassNames2(
            "w-full flex-grow disabled:text-neutral-400 disabled:bg-gray-200 dark:disabled:bg-gray-700 dark:disabled:opacity-50 dark:disabled:text-neutral-500 border-none focus:ring-2 focus:ring-blue-600 bg-slate-100 dark:bg-white/15 rounded-xl px-4 text-slate-900 dark:text-white dark:placeholder:text-slate-400 placeholder:text-slate-600 font-normal leading-normal",
            "small" === size ? "text-base sm:text-sm py-3" : "text-base py-2.5",
          )}
        />
      </div>
      <div className="overflow-auto custom-scrollbar max-h-[300px]">
        {items.map((item) => (
          <ModelPickerModelItem
            data-element-key={item.id}
            onClick={() => {
              onSelected(item);
              setText("");
            }}
            key={item.id}
          >
            <span
              className={joinClassNames2(
                "group-hover:bg-slate-900/10 group-active:bg-slate-900/20 dark:group-hover:bg-white/20 dark:group-active:bg-white/25 rounded-xl -z-0 w-full absolute inset-y-0 end-0 flex items-center pe-2",
              )}
            />
            <span className="flex items-center gap-2">
              <ModelAndProviderIcons
                model={item.id}
                defaultURL={item.iconUrl}
                size="rounded-small"
              />
              <span
                className={joinClassNames2(
                  "small" === size ? "text-base sm:text-sm" : "text-base",
                  "block truncate antialiased text-slate-900 dark:text-white",
                )}
              >
                {item.title}
              </span>
            </span>
          </ModelPickerModelItem>
        ))}
        {0 === items.length && "" !== text && (
          <div className="text-center antialiased cursor-default p-2 text-slate-600 dark:text-slate-400">
            <Trans id="ensdru" />
            {' "'}
            {text}"
          </div>
        )}
      </div>
    </Stack2>
  );
}
