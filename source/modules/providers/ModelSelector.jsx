import { CheckIcon } from "../icons/CheckIcon.jsx";
import {
  Combobox,
  ComboboxButton,
  ComboboxInput,
  ComboboxOptions,
  ComboboxOption,
} from "@headlessui/react";
import { useLingui, Trans } from "@lingui/react";
import { ModelAndProviderIcons } from "./ModelAndProviderIcons.jsx";
import { useMemo, useState } from "react";
import { filterByTitleSearch } from "../ChatUtilities.jsx";
import { Stack } from "../components/ui/Stack.jsx";
import { Row } from "../components/ui/Row.jsx";
import { ScreenReaderText } from "../components/ui/ScreenReaderText.jsx";
import { SvgIcon } from "../components/ui/SvgIcon.jsx";
import { joinClassNames } from "../ui/joinClassNames.jsx";
function WidthHeightView({
  className = "",
  width = "18px",
  height = "18px",
  ...rest
}) {
  return (
    <SvgIcon
      className={className}
      width={width}
      height={height}
      viewBox="0 0 18 18"
      {...rest}
    >
      <g fill="currentColor">
        <polyline
          points="12.5 6.25 9 2.75 5.5 6.25"
          fill="none"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
        />
        <polyline
          points="12.5 11.75 9 15.25 5.5 11.75"
          fill="none"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
        />
      </g>
    </SvgIcon>
  );
}
function ModelSelector({
  model,
  setModel,
  allModels,
  disabled,
  size = "medium",
  inputClassName,
}) {
  const { _ } = useLingui();
  const found =
    allModels.find((allModel) => allModel.id === model) || allModels[0];
  const [text, setText] = useState("");
  const items = useMemo(
    () => filterByTitleSearch(allModels, text),
    [text, allModels],
  );
  return (
    <Combobox
      value={found}
      onChange={(event) => {
        if (event) {
          setModel(event.id);
          setText("");
        }
      }}
      onClose={() => setText("")}
      disabled={disabled || allModels.length === 0}
    >
      <Row
        data-element-id="model-select"
        position="relative"
        fullWidth
        align="none"
      >
        <div className="ps-0.5 absolute start-2 top-1/2 transform -translate-y-1/2 pointer-events-none">
          {found ? (
            <ModelAndProviderIcons
              model={found.id}
              defaultURL={found.iconUrl}
              size="rounded-small"
            />
          ) : (
            <ModelAndProviderIcons size="rounded-small" />
          )}
        </div>
        <ComboboxButton
          data-element-id="model-select-button"
          disabled={disabled || allModels.length === 0}
          className="absolute end-2 top-1/2 transform -translate-y-1/2 disabled:text-neutral-400 disabled:bg-gray-200 dark:disabled:bg-gray-700 dark:disabled:opacity-50 dark:disabled:text-neutral-500"
        >
          <ScreenReaderText>
            <Trans id="9cUjxN" /* Open model selection menu */ />
          </ScreenReaderText>
          <WidthHeightView className="w-5 h-5" />
        </ComboboxButton>
        <ComboboxInput
          data-element-id="model-search-input"
          disabled={disabled || allModels.length === 0}
          displayValue={(selectedModel) => selectedModel?.title || ""}
          onChange={(event) => setText(event.target.value)}
          placeholder={_(
            allModels.length === 0
              ? {
                  id: "aKhyhj" /* Please login to select a model */,
                }
              : {
                  id: "cxgWdM" /* Search models */,
                },
          )}
          className={joinClassNames(
            "w-full flex-grow disabled:text-neutral-400 disabled:bg-gray-200 dark:disabled:bg-gray-700 dark:disabled:opacity-50 dark:disabled:text-neutral-500 border-none focus:ring-2 focus:ring-blue-600 bg-slate-100 dark:bg-white/15 rounded-xl ps-[45px] pe-8 text-slate-900 dark:text-white dark:placeholder:text-slate-400 placeholder:text-slate-600 font-normal leading-normal",
            size === "small" ? "text-base sm:text-sm py-3" : "text-base py-2.5",
            inputClassName,
          )}
        />
      </Row>
      <ComboboxOptions
        data-element-id="model-select-options"
        anchor={{
          to: "bottom start",
          gap: 10,
        }}
        className="flex flex-col ring-1 ring-slate-200 dark:ring-white/[15%] dark:bg-[--main-dark-popup-color] rounded-xl bg-white shadow-lg focus:outline-none overflow-hidden p-2 absolute z-[210] [--anchor-max-height:388px]"
        modal={false}
        style={{
          width: "var(--input-width)",
        }}
      >
        <Stack overflow="auto" scrollbar>
          {items.map((item) => (
            <ComboboxOption
              data-element-id="model-picker-model-item"
              data-element-key={item.id}
              className="text-slate-900 dark:text-white relative cursor-default select-none p-2 rounded-xl"
              value={item}
              key={item.id}
            >
              {({ selected, focus }) => (
                <>
                  <span
                    className={joinClassNames(
                      focus ? "bg-slate-900/10 dark:bg-white/20" : "",
                      "group-hover:bg-slate-900/10 group-active:bg-slate-900/20 dark:group-hover:bg-white/20 dark:group-active:bg-white/25 rounded-xl -z-0 w-full absolute inset-y-0 end-0 flex items-center pe-2",
                    )}
                  />
                  <Row gap="2">
                    <ModelAndProviderIcons
                      model={item.id}
                      defaultURL={item.iconUrl}
                      size="rounded-small"
                    />
                    <span
                      className={joinClassNames(
                        selected ? "font-semibold" : "font-normal",
                        size === "small" ? "text-base sm:text-sm" : "text-base",
                        "block truncate antialiased text-slate-900 dark:text-white",
                      )}
                    >
                      {item.title}
                    </span>
                  </Row>
                  {selected ? (
                    <span className="text-blue-600 dark:text-blue-500 absolute inset-y-0 end-0 flex items-center pe-2">
                      <CheckIcon className="h-5 w-5" aria-hidden="true" />
                    </span>
                  ) : null}
                </>
              )}
            </ComboboxOption>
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
      </ComboboxOptions>
    </Combobox>
  );
}
export { WidthHeightView };
export { ModelSelector };
