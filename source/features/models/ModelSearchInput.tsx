import type { Model } from "../../shared/types";
import { ModelAndProviderIcons } from "./ModelAndProviderIcons.tsx";
import { filterByTitleSearch } from "../../shared/utils/text.ts";
import { useLingui, Trans } from "@lingui/react";
import { useMemo, useState } from "react";
import { Stack } from "../../shared/ui/Stack.tsx";
import { Row } from "../../shared/ui/Row.tsx";
import { InlineRow } from "../../shared/ui/InlineRow.tsx";
import { OptionHoverBar } from "../../shared/ui/text/OptionHoverBar.tsx";
import { OptionTitle } from "../../shared/ui/text/OptionTitle.tsx";
import { SearchEmptyNote } from "../../shared/ui/layout/SearchEmptyNote.tsx";
import { Button } from "../../shared/ui/Button.tsx";
import { Field } from "../../shared/ui/Field.tsx";
import type { ButtonProps } from "../../shared/ui/Button.tsx";
import type { FieldProps } from "../../shared/ui/Field.tsx";

function ModelSearchInputFrame(props: FieldProps) {
  return (
    <Field
      variant="soft15"
      layout="filled"
      dimmedWhenDisabled="dark"
      greyWhenDisabled
      rounded="xl"
      padding="x4"
      fullWidth
      text="base"
      font="normal"
      leading="normal"
      growWide
      {...props}
    />
  );
}

function ModelPickerModelItem(props: ButtonProps) {
  return (
    <Button
      tone="strong"
      rounded="xl"
      layout="block"
      fullWidth
      padding="iconMd"
      cursor="pointer"
      position="relative"
      className="select-none hover:bg-gray-100 dark:hover:bg-gray-600"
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
      <Stack overflow="auto" scrollbar maxHeight="300px">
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
              <OptionTitle textSizeSm={size === "small" ? "sm" : undefined}>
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
