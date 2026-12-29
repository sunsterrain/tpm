import {
  type ComponentProps,
  type FocusEvent,
  type Dispatch,
  type MouseEventHandler,
  type SetStateAction,
  useState,
} from "react";
import { SearchInput } from "../../shared/ui/SearchInput.tsx";
import { SearchExpandButton } from "./PluginsElements.tsx";
import { SearchIcon } from "../../shared/icons/SearchIcon.tsx";
import { tooltip } from "../../shared/ui/tooltip.ts";
import { useLingui } from "@lingui/react";
import { ChecklistIcon } from "../../shared/icons/ChecklistIcon.tsx";
import { joinClassNames } from "../../shared/utils/joinClassNames.ts";
import { SquareToolbarButton } from "./ui/SquareToolbarButton.tsx";

interface StoreSearchInputProps {
  elementId: string;
  searchText: string;
  onSearchTextChange: Dispatch<SetStateAction<string>>;
  hideTitle: boolean;
}

/** Search box of a store tab (plugins, skills or MCPs). */
export function StoreSearchInput({
  elementId,
  searchText,
  onSearchTextChange,
  hideTitle,
}: StoreSearchInputProps) {
  const { _: translate } = useLingui();
  return (
    <ExpandingSearchInput
      data-element-id={elementId}
      type="search"
      placeholder={translate("Search")}
      searchText={searchText}
      onChange={(event) => onSearchTextChange(event.target.value)}
      containerClassName={joinClassNames(
        "flex-1 min-w-0 md:flex-initial",
        hideTitle ? "md:w-1/2" : "md:w-full",
      )}
    />
  );
}

/** Switches a store tab to selecting several items at once. */
export function SelectMultipleButton({
  elementId,
  onClick,
}: {
  elementId: string;
  onClick: MouseEventHandler<HTMLButtonElement>;
}) {
  const { _: translate } = useLingui();
  const label = translate("Select multiple");
  return (
    <SquareToolbarButton
      data-element-id={elementId}
      type="button"
      onClick={onClick}
      {...tooltip(label)}
      aria-label={label}
    >
      <ChecklistIcon className="w-5 h-5" />
    </SquareToolbarButton>
  );
}

type ExpandingSearchInputProps = Omit<
  WithDefaults<ComponentProps<typeof SearchInput>, "value" | "placeholder">,
  "searchText" | "placeholder" | "onBlur"
> & {
  searchText: string;
  placeholder: string;
  onBlur?: (event: FocusEvent<HTMLInputElement>) => void;
};

function ExpandingSearchInput({
  searchText,
  placeholder,
  onBlur,
  ...rest
}: ExpandingSearchInputProps) {
  const { _: translate } = useLingui();
  const [isExpanded, setIsExpanded] = useState(false);
  const restEntry = rest["aria-label"] || placeholder || translate("Search");
  return isExpanded || searchText ? (
    <SearchInput
      {...rest}
      value={searchText}
      placeholder={placeholder}
      autoFocus={true}
      onBlur={(event) => {
        onBlur?.(event);
        if (!event.currentTarget.value) {
          setIsExpanded(false);
        }
      }}
    />
  ) : (
    <SearchExpandButton
      type="button"
      data-element-id="search-expand-button"
      onClick={() => setIsExpanded(true)}
      aria-label={restEntry}
      aria-expanded={false}
      {...tooltip(restEntry)}
    >
      <SearchIcon className="w-5 h-5" aria-hidden="true" />
    </SearchExpandButton>
  );
}
