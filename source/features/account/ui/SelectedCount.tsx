import { Trans } from "@lingui/react";
import { joinClassNames } from "../../../shared/utils/joinClassNames.ts";
import { ChipIconButton } from "./ChipIconButton.tsx";
import { CompactCloseIcon } from "./CompactCloseIcon.tsx";

/** "3 selected", with a button in front that clears the selection. */
export function SelectedCount({
  count,
  clearButtonElementID,
  onClear,
  className,
}: {
  count: number;
  clearButtonElementID: string;
  onClear: () => void;
  className?: string;
}) {
  return (
    <div
      className={joinClassNames(
        "flex items-center gap-2 text-slate-600 dark:text-slate-300",
        className,
      )}
    >
      <ChipIconButton data-element-id={clearButtonElementID} onClick={onClear}>
        <CompactCloseIcon />
      </ChipIconButton>
      <span>
        {count} <Trans id="selected" />
      </span>
    </div>
  );
}
