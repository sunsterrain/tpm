import "../ChatPage.jsx";
import { ModelAndProviderIcons } from "../providers/ModelAndProviderIcons.jsx";
import { filterByTitleSearch } from "../ChatUtilities.jsx";
import { useLingui, Trans } from "@lingui/react";
import { useMemo, useState } from "react";
import { Stack } from "../components/ui/Stack.jsx";
import { Row } from "../components/ui/Row.jsx";

import { InlineRow } from "../components/ui/InlineRow.jsx";

import { OptionHoverBar } from "../components/text/OptionHoverBar.jsx";
import { OptionTitle } from "../components/text/OptionTitle.jsx";
import { SearchEmptyNote } from "../components/layout/SearchEmptyNote.jsx";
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
  const items = useMemo(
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
        {items.map((item) => (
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
        {items.length === 0 && inputText !== "" && (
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
