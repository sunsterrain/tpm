import { joinClassNames } from "../../shared/utils/joinClassNames.ts";
import type { Model } from "../../shared/types";
import { ModelAndProviderIcons } from "./ModelAndProviderIcons.tsx";
import { filterByTitleSearch } from "../../shared/utils/text.ts";
import { useLingui, Trans } from "@lingui/react";
import { useMemo, useState } from "react";

import { OptionHoverBar } from "../../shared/ui/text/OptionHoverBar.tsx";
import { OptionTitle } from "../../shared/ui/text/OptionTitle.tsx";
import { SearchEmptyNote } from "../../shared/ui/layout/SearchEmptyNote.tsx";
import { Button, type ButtonProps } from "../../shared/ui/Button.tsx";
import { Field, type FieldProps } from "../../shared/ui/Field.tsx";

function ModelSearchInputFrame(props: FieldProps) {
  return (
    <Field
      variant="soft15"
      layout="filled"
      {...props}
      className={joinClassNames(
        "dark:disabled:bg-gray-700 dark:disabled:text-neutral-500 dark:disabled:opacity-50 disabled:bg-gray-200 disabled:text-neutral-400 rounded-xl px-4 w-full text-base font-normal leading-normal flex-grow",
        props.className,
      )}
    />
  );
}

function ModelPickerModelItem(props: ButtonProps) {
  return (
    <Button
      className="text-slate-900 dark:text-white rounded-xl block w-full p-2 cursor-pointer relative select-none hover:bg-gray-100 dark:hover:bg-gray-600"
      {...props}
    />
  );
}

interface ModelSearchInputProps {
  onSelected: (event: Model) => void;
  allModels: Model[];
  disabled?: boolean;
  size?: "small" | "rounded-small" | "medium";
  setModel?: () => void;
}

export function ModelSearchInput({
  onSelected,
  allModels,
  disabled,
  size = "medium",
}: ModelSearchInputProps) {
  const { _: translate } = useLingui();
  const [inputText, setInputText] = useState("");
  const matchingModels = useMemo(
    () => filterByTitleSearch(allModels, inputText),
    [inputText, allModels],
  );
  return (
    <div className="space-y-2">
      <div className="flex relative w-full">
        <ModelSearchInputFrame
          data-element-id="model-search-input"
          disabled={disabled || allModels.length === 0}
          onChange={(event) => setInputText(event.target.value)}
          placeholder={translate("Search models")}
          className={`${size === "small" ? "py-3" : "py-2.5"} ${size === "small" ? "sm:text-sm" : ""}`}
        />
      </div>
      <div className="overflow-auto custom-scrollbar max-h-[300px]">
        {matchingModels.map((item) => (
          <ModelPickerModelItem
            data-element-id="model-picker-model-item"
            data-element-key={item.id}
            onClick={() => {
              onSelected(item);
              setInputText("");
            }}
            key={item.id}
          >
            <OptionHoverBar />
            <span className="flex items-center gap-2">
              <ModelAndProviderIcons
                model={item.id}
                defaultURL={item.iconUrl}
                size="rounded-small"
              />
              <OptionTitle className={size === "small" ? "sm:text-sm" : ""}>
                {item.title}
              </OptionTitle>
            </span>
          </ModelPickerModelItem>
        ))}
        {matchingModels.length === 0 && inputText !== "" && (
          <SearchEmptyNote>
            <Trans id="Nothing found for" />
            {' "'}
            {inputText}"
          </SearchEmptyNote>
        )}
      </div>
    </div>
  );
}
