import { type ComponentProps, type ReactNode, useMemo, useState } from "react";
import { joinClassNames } from "../../utils/joinClassNames.ts";
import type { Model, Agent } from "../../types";
import { ComboboxOption, Combobox } from "@headlessui/react";
import { CheckIcon } from "../../icons/CheckIcon.tsx";
import { ChevronUpDownIcon } from "../../icons/ChevronUpDownIcon.tsx";

import { ScreenReaderText } from "../ScreenReaderText.tsx";

import { SelectorOpenButton } from "../buttons/SelectorOpenButton.tsx";
import { SelectorSearchField } from "../fields/SelectorSearchField.tsx";

import { OptionHoverBar } from "../text/OptionHoverBar.tsx";
import { OptionTitle } from "../text/OptionTitle.tsx";
import { SelectedOptionMark } from "../text/SelectedOptionMark.tsx";
import { OptionList, type OptionListProps } from "../OptionList.tsx";

/** Floating list under a selector field, as wide as the field. */
function SelectorOptionList({ className, ...props }: OptionListProps) {
  return (
    <OptionList
      surface="popup"
      className={joinClassNames("flex flex-col rounded-xl p-2 absolute overflow-hidden", className)}
      anchor={{ to: "bottom start", gap: 10 }}
      modal={false}
      style={{ width: "var(--input-width)" }}
      {...props}
    />
  );
}

type SelectorChoiceProps = Omit<
  WithDefaults<ComponentProps<typeof ComboboxOption>, "value">,
  "option" | "icon" | "size" | "className" | "titleClassName"
> & {
  option: Agent;
  icon: ReactNode;
  size: string;
  className?: string;
  titleClassName?: string;
};

/** One entry in the open list: hover bar, icon, title and a tick when it is chosen. */
function SelectorChoice({
  option,
  icon,
  size,
  className,
  titleClassName,
  ...props
}: SelectorChoiceProps) {
  return (
    <ComboboxOption
      className={joinClassNames(
        "text-slate-900 dark:text-white p-2 cursor-default select-none relative rounded-xl",
        className,
      )}
      data-element-key={option.id}
      value={option}
      {...props}
    >
      {({ selected, focus }) => (
        <>
          <OptionHoverBar highlighted={focus} />
          <div className="flex items-center gap-2">
            {icon}
            <OptionTitle
              className={joinClassNames(
                selected ? "font-semibold" : "font-normal",
                size === "small" && "sm:text-sm",
                titleClassName,
              )}
            >
              {option.title}
            </OptionTitle>
          </div>
          {selected ? (
            <SelectedOptionMark>
              <CheckIcon className="w-5 h-5" aria-hidden="true" />
            </SelectedOptionMark>
          ) : null}
        </>
      )}
    </ComboboxOption>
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
  fieldLook?: string;
  fieldClassName: string;
  listClassName: string;
  optionClassName?: string;
  getTitleClassName?: (agent: Agent) => string;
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
  fieldLook,
  fieldClassName,
  listClassName,
  optionClassName,
  getTitleClassName,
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
      <div data-element-id={elementIDs.root} className="flex relative w-full">
        <div className="top-1/2 -translate-y-1/2 absolute pointer-events-none ps-0.5 start-2 transform">
          {renderIcon(selectedOption)}
        </div>
        <SelectorOpenButton data-element-id={elementIDs.button} disabled={isDisabled}>
          <ScreenReaderText>{openLabel}</ScreenReaderText>
          <ChevronUpDownIcon className="w-5 h-5" />
        </SelectorOpenButton>
        <SelectorSearchField
          data-element-id={elementIDs.input}
          disabled={isDisabled}
          displayValue={(option: any) => option?.title || ""}
          onChange={(event) => setQuery(event.target.value)}
          placeholder={placeholder}
          size={size}
          look={fieldLook}
          className={fieldClassName}
        />
      </div>
      <SelectorOptionList data-element-id={elementIDs.list} className={listClassName}>
        <div className="overflow-auto custom-scrollbar">
          {matchingOptions.map((option: Agent) => (
            <SelectorChoice
              data-element-id={elementIDs.option}
              option={option}
              icon={renderIcon(option)}
              size={size}
              className={optionClassName}
              titleClassName={getTitleClassName?.(option)}
              key={option.id}
            />
          ))}
          {matchingOptions.length === 0 && query !== "" && renderEmptyNote(query)}
        </div>
      </SelectorOptionList>
    </Combobox>
  );
}
