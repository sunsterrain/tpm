import { Trans } from "@lingui/react";

const appearances = {
  compact:
    "block w-fit rounded-md py-1.5 ps-2 pe-8 text-gray-700 dark:text-white border border-gray-200 dark:border-zinc-600 dark:bg-zinc-800 text-sm focus:ring-0 focus:border-gray-200 dark:focus:border-zinc-600",
  toolbar:
    "self-stretch flex w-fit rounded-lg py-2 ps-3 pe-7 sm:pe-8 border-gray-300 dark:border-gray-700 dark:bg-zinc-800 text-sm focus:ring-0 focus:border-gray-200 dark:focus:border-zinc-600",
};

interface LibrarySortSelectProps {
  appearance?: "toolbar" | "compact";
  value: string | number | string[];
  onSortChange: (nextStateOrUpdater: string) => void;
}

/** Sort order of the agent (`compact`) and prompt (`toolbar`) libraries. */
export function LibrarySortSelect({
  appearance = "compact",
  value,
  onSortChange,
}: LibrarySortSelectProps) {
  return (
    <select
      className={appearances[appearance]}
      data-element-id="sort-characters"
      value={value}
      onChange={(event) => onSortChange(event.target.value)}
    >
      <option value="title">
        {"↓ "}
        <Trans id="MHrjPM" /* Title */ />
      </option>
      <option value="lastUsedAt">
        <Trans id="tKCBU0" /* Last Used */ />
      </option>
      <option value="createdAt">
        <Trans id="JwWiPD" /* Last Created */ />
      </option>
    </select>
  );
}
