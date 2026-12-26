import { ModelAndProviderIcons } from "./ModelAndProviderIcons.jsx";
import { filterByTitleSearch } from "../../shared/utils/text.js";
import { useLingui, Trans } from "@lingui/react";
import { useMemo, useState } from "react";
import { Stack } from "../../shared/ui/Stack.jsx";
import { Row } from "../../shared/ui/Row.jsx";
import { InlineRow } from "../../shared/ui/InlineRow.jsx";
import { OptionHoverBar } from "../../shared/ui/text/OptionHoverBar.jsx";
import { OptionTitle } from "../../shared/ui/text/OptionTitle.jsx";
import { SearchEmptyNote } from "../../shared/ui/layout/SearchEmptyNote.jsx";
import {
  ModelPickerModelItem,
  ModelSearchInputFrame,
} from "./ModelSearchInputElements.jsx";

export function ModelSearchInput({
  onSelected,
  allModels,
  disabled,
  size = "medium",
}) {
  const { _ } = useLingui();
  const [inputText, setInputText] = useState("");
  const matchingModels = useMemo(
    () => filterByTitleSearch(allModels, inputText),
    [inputText, allModels],
  );
  return (
    <Stack space="2">
      <Row position="relative" fullWidth align="none">
        <ModelSearchInputFrame
          data-element-id="model-search-input"
          disabled={disabled || allModels.length === 0}
          onChange={(event) => setInputText(event.target.value)}
          placeholder={_({
            id: "cxgWdM" /* Search models */,
          })}
          py={size === "small" ? "3" : "2.5"}
          scaleSm={size === "small" ? "sm" : undefined}
        />
      </Row>
      <Stack overflow="auto" scrollbar className="max-h-[300px]">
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
            <InlineRow gap="2">
              <ModelAndProviderIcons
                model={item.id}
                defaultURL={item.iconUrl}
                size="rounded-small"
              />
              <OptionTitle className={size === "small" ? "sm:text-sm" : ""}>
                {item.title}
              </OptionTitle>
            </InlineRow>
          </ModelPickerModelItem>
        ))}
        {matchingModels.length === 0 && inputText !== "" && (
          <SearchEmptyNote>
            <Trans id="ensdru" /* Nothing found for */ />
            {' "'}
            {inputText}"
          </SearchEmptyNote>
        )}
      </Stack>
    </Stack>
  );
}
