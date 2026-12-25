import { CheckIcon } from "../../shared/icons/CheckIcon.jsx";
import { Combobox } from "@headlessui/react";
import { useLingui, Trans } from "@lingui/react";
import { ModelAndProviderIcons } from "./ModelAndProviderIcons.jsx";
import { useMemo, useState } from "react";
import { filterByTitleSearch } from "../../shared/utils/text.js";
import { Stack } from "../../shared/ui/Stack.jsx";
import { Row } from "../../shared/ui/Row.jsx";
import { ScreenReaderText } from "../../shared/ui/ScreenReaderText.jsx";
import { SvgIcon } from "../../shared/ui/SvgIcon.jsx";
import { joinClassNames } from "../../shared/utils/joinClassNames.js";
import { FieldLeadingOverlay } from "../../shared/ui/layout/FieldLeadingOverlay.jsx";
import { OptionHoverBar } from "../../shared/ui/text/OptionHoverBar.jsx";
import { OptionTitle } from "../../shared/ui/text/OptionTitle.jsx";
import { SearchEmptyNote } from "../../shared/ui/layout/SearchEmptyNote.jsx";
import { SelectedOptionMark } from "../../shared/ui/text/SelectedOptionMark.jsx";
import { SelectorOpenButton } from "../../shared/ui/buttons/SelectorOpenButton.jsx";
import { SelectorOption } from "../../shared/ui/menus/SelectorOption.jsx";
import { SelectorOptionList } from "../../shared/ui/menus/SelectorOptionList.jsx";
import { SelectorSearchField } from "../../shared/ui/fields/SelectorSearchField.jsx";

export function ChevronUpDownIcon({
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

export function ModelSelector({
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
  const [inputText, setInputText] = useState("");
  const items = useMemo(
    () => filterByTitleSearch(allModels, inputText),
    [inputText, allModels],
  );
  return (
    <Combobox
      value={found}
      onChange={(event) => {
        if (event) {
          setModel(event.id);
          setInputText("");
        }
      }}
      onClose={() => setInputText("")}
      disabled={disabled || allModels.length === 0}
    >
      <Row
        data-element-id="model-select"
        position="relative"
        fullWidth
        align="none"
      >
        <FieldLeadingOverlay>
          {found ? (
            <ModelAndProviderIcons
              model={found.id}
              defaultURL={found.iconUrl}
              size="rounded-small"
            />
          ) : (
            <ModelAndProviderIcons size="rounded-small" />
          )}
        </FieldLeadingOverlay>
        <SelectorOpenButton
          data-element-id="model-select-button"
          disabled={disabled || allModels.length === 0}
        >
          <ScreenReaderText>
            <Trans id="9cUjxN" /* Open model selection menu */ />
          </ScreenReaderText>
          <ChevronUpDownIcon className="w-5 h-5" />
        </SelectorOpenButton>
        <SelectorSearchField
          data-element-id="model-search-input"
          disabled={disabled || allModels.length === 0}
          displayValue={(selectedModel) => selectedModel?.title || ""}
          onChange={(event) => setInputText(event.target.value)}
          placeholder={_(
            allModels.length === 0
              ? {
                  id: "aKhyhj" /* Please login to select a model */,
                }
              : {
                  id: "cxgWdM" /* Search models */,
                },
          )}
          fullWidth
          pe="8"
          py={size === "small" ? "3" : "2.5"}
          scaleSm={size === "small" ? "sm" : undefined}
          className={joinClassNames("ps-[45px]", inputClassName)}
        />
      </Row>
      <SelectorOptionList
        data-element-id="model-select-options"
        anchor={{
          to: "bottom start",
          gap: 10,
        }}
        className="z-[210] [--anchor-max-height:388px]"
        modal={false}
        style={{
          width: "var(--input-width)",
        }}
      >
        <Stack overflow="auto" scrollbar>
          {items.map((item) => (
            <SelectorOption
              data-element-id="model-picker-model-item"
              data-element-key={item.id}
              value={item}
              key={item.id}
            >
              {({ selected, focus }) => (
                <>
                  <OptionHoverBar
                    className={focus ? "bg-slate-900/10 dark:bg-white/20" : ""}
                  />
                  <Row gap="2">
                    <ModelAndProviderIcons
                      model={item.id}
                      defaultURL={item.iconUrl}
                      size="rounded-small"
                    />
                    <OptionTitle
                      weight={selected ? "semibold" : "normal"}
                      className={size === "small" ? "sm:text-sm" : ""}
                    >
                      {item.title}
                    </OptionTitle>
                  </Row>
                  {selected ? (
                    <SelectedOptionMark>
                      <CheckIcon className="h-5 w-5" aria-hidden="true" />
                    </SelectedOptionMark>
                  ) : null}
                </>
              )}
            </SelectorOption>
          ))}
          {items.length === 0 && inputText !== "" && (
            <SearchEmptyNote>
              <Trans id="ensdru" /* Nothing found for */ />
              {' "'}
              {inputText}"
            </SearchEmptyNote>
          )}
        </Stack>
      </SelectorOptionList>
    </Combobox>
  );
}
