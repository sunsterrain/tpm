import { joinClassNames } from "../../../shared/utils/joinClassNames.ts";

/** A table row that is picked by clicking it and stays tinted while picked. */
export function SelectableTableRow({ selected, ...props }) {
  return (
    <tr
      {...props}
      className={joinClassNames(
        "transition-all cursor-pointer",
        selected
          ? "bg-slate-900/10 dark:bg-white/10"
          : "hover:bg-slate-900/5 dark:hover:bg-white/5",
      )}
    />
  );
}
