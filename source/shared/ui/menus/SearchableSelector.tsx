import type { Model } from "../../types";
import { useMemo, useState } from "react";
import { Combobox } from "@headlessui/react";
import { CheckIcon } from "../../icons/CheckIcon.tsx";
import { ChevronUpDownIcon } from "../../icons/ChevronUpDownIcon.tsx";
import { Row } from "../Row.tsx";
import { ScreenReaderText } from "../ScreenReaderText.tsx";
import { Stack } from "../Stack.tsx";
import { SelectorOpenButton } from "../buttons/SelectorOpenButton.tsx";
import { SelectorSearchField } from "../fields/SelectorSearchField.tsx";
import { FieldLeadingOverlay } from "../layout/FieldLeadingOverlay.tsx";
import { OptionHoverBar } from "../text/OptionHoverBar.tsx";
import { OptionTitle } from "../text/OptionTitle.tsx";
import { SelectedOptionMark } from "../text/SelectedOptionMark.tsx";
import { OptionRow } from "../OptionRow.tsx";
import { OptionList } from "../OptionList.tsx";
import type { OptionListProps } from "../OptionList.tsx";
import type { Agent } from "../../types";
import type { OptionRowProps } from "../OptionRow.tsx";
import type { ReactNode } from "react";

const MAX_HEIGHTS: Record<string, any> = {
  "300px": "[--anchor-max-height:300px]",
  "388px": "[--anchor-max-height:388px]",
};

/** Floating list under a selector field, as wide as the field. */
function SelectorOptionList({
  maxHeight,
  ...props
}: Omit<OptionListProps, "maxHeight"> & { maxHeight: string }) {
  return (
    <OptionList
      surface="popup"
      layout="column"
      rounded="xl"
      padding="2"
      placement="floating"
      scroll="hidden"
      anchor={{ to: "bottom start", gap: 10 }}
      modal={false}
      style={{ width: "var(--input-width)" }}
      className={MAX_HEIGHTS[maxHeight]}
      {...props}
    />
  );
}

function SelectorOption(props: OptionRowProps) {
  return (
    <OptionRow
      tone="strong"
      padding="2"
      cursor="default"
      noSelect
      position="relative"
      className="rounded-xl"
      {...props}
    />
  );
}

type SelectorChoiceProps = Omit<
  WithDefaults<OptionRowProps, "value">,
  "option" | "icon" | "size" | "titleProps"
> & {
  option: Agent;
  icon: ReactNode;
  size: string;
  titleProps: { italic: boolean } | undefined;
};

/** One entry in the open list: hover bar, icon, title and a tick when it is chosen. */
function SelectorChoice({ option, icon, size, titleProps, ...props }: SelectorChoiceProps) {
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

interface SearchableSelectorProps {
  elementIDs: { root: string; button: string; input: string; list: string; option: string };
  options: Agent[] | Model[];
  selectedOption: Agent;
  onSelect: (agent: Agent) => void;
  filterOptions: (agents: Agent[], query: string) => Agent[];
  renderIcon: (agent: Agent) => ReactNode;
  openLabel: ReactNode;
  placeholder: string;
  renderEmptyNote: (query: string) => ReactNode;
  disabled: boolean | undefined;
  size: string;
  fieldProps: any;
  listProps: any;
  optionProps?: { group: boolean };
  getTitleProps?: (agent: Agent) => { italic: boolean };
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
}: SearchableSelectorProps) {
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
          displayValue={(option: any) => option?.title || ""}
          onChange={(event) => setQuery(event.target.value)}
          placeholder={placeholder}
          size={size}
          {...fieldProps}
        />
      </Row>
      <SelectorOptionList data-element-id={elementIDs.list} {...listProps}>
        <Stack overflow="auto" scrollbar>
          {matchingOptions.map((option: Agent) => (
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
