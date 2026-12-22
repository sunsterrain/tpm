import { joinClassNames } from "../ui/joinClassNames.jsx";
import "../ChatPage.jsx";
import { ModelAndProviderIcons } from "../providers/ModelAndProviderIcons.jsx";
import { filterByTitleSearch } from "../ChatUtilities.jsx";
import { useLingui, Trans } from "@lingui/react";
import { useMemo, useState } from "react";
import { Stack } from "../components/ui/Stack.jsx";
import { Row } from "../components/ui/Row.jsx";
import { Text } from "../components/ui/Text.jsx";
import { InlineRow } from "../components/ui/InlineRow.jsx";
export function ModelSearchInput({
  onSelected,
  allModels,
  disabled,
  size = "medium",
}) {
  const { _ } = useLingui();
  const [text, setText] = useState("");
  const items = useMemo(
    () => filterByTitleSearch(allModels, text),
    [text, allModels],
  );
  return (
    <Stack space="2">
      <Row position="relative" fullWidth align="none">
        <input
          data-element-id="model-search-input"
          disabled={disabled || allModels.length === 0}
          onChange={(event) => setText(event.target.value)}
          placeholder={_({
            id: "cxgWdM" /* Search models */,
          })}
          className={joinClassNames(
            "w-full flex-grow disabled:text-neutral-400 disabled:bg-gray-200 dark:disabled:bg-gray-700 dark:disabled:opacity-50 dark:disabled:text-neutral-500 border-none focus:ring-2 focus:ring-blue-600 bg-slate-100 dark:bg-white/15 rounded-xl px-4 text-slate-900 dark:text-white dark:placeholder:text-slate-400 placeholder:text-slate-600 font-normal leading-normal",
            size === "small" ? "text-base sm:text-sm py-3" : "text-base py-2.5",
          )}
        />
      </Row>
      <Stack overflow="auto" scrollbar className="max-h-[300px]">
        {items.map((item) => (
          <button
            data-element-id="model-picker-model-item"
            data-element-key={item.id}
            className="text-slate-900 dark:text-white relative select-none p-2 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-600 block w-full cursor-pointer"
            onClick={() => {
              onSelected(item);
              setText("");
            }}
            key={item.id}
          >
            <span
              className={joinClassNames(
                "group-hover:bg-slate-900/10 group-active:bg-slate-900/20 dark:group-hover:bg-white/20 dark:group-active:bg-white/25 rounded-xl -z-0 w-full absolute inset-y-0 end-0 flex items-center pe-2",
              )}
            />
            <InlineRow gap="2">
              <ModelAndProviderIcons
                model={item.id}
                defaultURL={item.iconUrl}
                size="rounded-small"
              />
              <Text
                tone="strong"
                truncate
                block
                antialiased
                className={joinClassNames(
                  size === "small" ? "text-base sm:text-sm" : "text-base",
                )}
              >
                {item.title}
              </Text>
            </InlineRow>
          </button>
        ))}
        {items.length === 0 && text !== "" && (
          <Stack
            textAlign="center"
            antialiased
            cursor="default"
            padding="2"
            className="text-slate-600 dark:text-slate-400"
          >
            <Trans id="ensdru" /* Nothing found for */ />
            {' "'}
            {text}"
          </Stack>
        )}
      </Stack>
    </Stack>
  );
}
