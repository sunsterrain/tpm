import { useMemo, useState } from "react";
import { Combobox } from "@headlessui/react";
import { CheckIcon } from "../../icons/CheckIcon.jsx";
import { ChevronUpDownIcon } from "../../icons/ChevronUpDownIcon.jsx";
import { Row } from "../Row.jsx";
import { ScreenReaderText } from "../ScreenReaderText.jsx";
import { Stack } from "../Stack.jsx";
import { SelectorOpenButton } from "../buttons/SelectorOpenButton.jsx";
import { SelectorSearchField } from "../fields/SelectorSearchField.jsx";
import { FieldLeadingOverlay } from "../layout/FieldLeadingOverlay.jsx";
import { OptionHoverBar } from "../text/OptionHoverBar.jsx";
import { OptionTitle } from "../text/OptionTitle.jsx";
import { SelectedOptionMark } from "../text/SelectedOptionMark.jsx";
import { SelectorOption } from "./SelectorOption.jsx";
import { SelectorOptionList } from "./SelectorOptionList.jsx";

/** One entry in the open list: hover bar, icon, title and a tick when it is chosen. */
function SelectorChoice({ option, icon, size, titleProps, ...props }) {
  return (
    <SelectorOption data-element-key={option.id} value={option} {...props}>
      {({ selected, focus }) => (
        <>
          <OptionHoverBar highlighted={focus} />
          <Row gap="2">
            {icon}
            <OptionTitle
              weight={selected ? "semibold" : "normal"}
              textSizeSm={size === "small" ? "sm" : undefined}
              {...titleProps}
            >
              {option.title}
            </OptionTitle>
          </Row>
          {selected ? (
            <SelectedOptionMark>
              <CheckIcon size="5" aria-hidden="true" />
            </SelectedOptionMark>
          ) : null}
        </>
      )}
    </SelectorOption>
  );
}

/**
 * Field that shows the chosen option and opens a searchable list of `{ id, title }` options.
 * `elementIDs` names the parts: root, button, input, list and option.
 * `renderIcon` gets an option, or nothing when no option is chosen.
 */
export function SearchableSelector({
  elementIDs,
  options,
  selectedOption,
  onSelect,
  filterOptions,
  renderIcon,
  openLabel,
  placeholder,
  renderEmptyNote,
  disabled,
  size,
  fieldProps,
  listProps,
  optionProps,
  getTitleProps,
}) {
  const [query, setQuery] = useState("");
  const matchingOptions = useMemo(() => filterOptions(options, query), [options, query]);
  const isDisabled = disabled || options.length === 0;
  return (
    <Combobox
      value={selectedOption}
      onChange={(option) => {
        if (option) {
          onSelect(option);
          setQuery("");
        }
      }}
      onClose={() => setQuery("")}
      disabled={isDisabled}
    >
      <Row data-element-id={elementIDs.root} position="relative" fullWidth align="none">
        <FieldLeadingOverlay>{renderIcon(selectedOption)}</FieldLeadingOverlay>
        <SelectorOpenButton data-element-id={elementIDs.button} disabled={isDisabled}>
          <ScreenReaderText>{openLabel}</ScreenReaderText>
          <ChevronUpDownIcon size="5" />
        </SelectorOpenButton>
        <SelectorSearchField
          data-element-id={elementIDs.input}
          disabled={isDisabled}
          displayValue={(option) => option?.title || ""}
          onChange={(event) => setQuery(event.target.value)}
          placeholder={placeholder}
          size={size}
          {...fieldProps}
        />
      </Row>
      <SelectorOptionList data-element-id={elementIDs.list} {...listProps}>
        <Stack overflow="auto" scrollbar>
          {matchingOptions.map((option) => (
            <SelectorChoice
              data-element-id={elementIDs.option}
              option={option}
              icon={renderIcon(option)}
              size={size}
              titleProps={getTitleProps?.(option)}
              key={option.id}
              {...optionProps}
            />
          ))}
          {matchingOptions.length === 0 && query !== "" && renderEmptyNote(query)}
        </Stack>
      </SelectorOptionList>
    </Combobox>
  );
}
