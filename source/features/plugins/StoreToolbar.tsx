import { tooltip } from "../../shared/ui/tooltip.ts";
import { useLingui } from "@lingui/react";
import { ChecklistIcon } from "../../shared/icons/ChecklistIcon.tsx";
import { joinClassNames } from "../../shared/utils/joinClassNames.ts";
import { SquareToolbarButton } from "./ui/SquareToolbarButton.tsx";
import { ExpandingSearchInput } from "./PluginStoreElements.tsx";
import type { Dispatch, MouseEventHandler, SetStateAction } from "react";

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
      placeholder={translate({ id: "A1taO8" /* Search */ })}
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
  const label = translate({ id: "xwI_lX" /* Select multiple */ });
  return (
    <SquareToolbarButton
      data-element-id={elementId}
      type="button"
      onClick={onClick}
      {...tooltip(label)}
      aria-label={label}
    >
      <ChecklistIcon size="5" />
    </SquareToolbarButton>
  );
}
