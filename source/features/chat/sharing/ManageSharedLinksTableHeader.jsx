import { RelativePaddedHeaderCell } from "../../../shared/ui/common/RelativePaddedHeaderCell.jsx";
import { TableRowCheckbox } from "../ui/TableRowCheckbox.jsx";
import { SharedLinksHeaderCell } from "../ui/SharedLinksHeaderCell.jsx";
import { Trans } from "@lingui/react";
import { joinClassNames } from "../../../shared/utils/joinClassNames.js";
import { ChevronDownIcon } from "@heroicons/react/20/solid";
import { RelativeHeaderCell } from "../../../shared/ui/common/RelativeHeaderCell.jsx";

/** Column title that sorts the table; the arrow shows on hover or while sorted. */
function SortableHeaderCell({ elementId, className, column, label, sort, toggleSort }) {
  return (
    <SharedLinksHeaderCell scope="col" className={className}>
      <button
        data-element-id={elementId}
        type="button"
        className="group inline-flex"
        onClick={() => toggleSort(column)}
      >
        {label}
        <span
          className={joinClassNames(
            "ms-2 flex-none rounded",
            sort.sortBy === column && sort.order
              ? "text-gray-700 bg-gray-100 dark:bg-zinc-800 dark:text-white group-hover:bg-gray-200 dark:group-hover:bg-zinc-700"
              : "invisible text-gray-500 group-hover:visible",
            sort.order === "asc" ? "-scale-y-100" : "",
          )}
        >
          <ChevronDownIcon className="h-5 w-5" aria-hidden="true" />
        </span>
      </button>
    </SharedLinksHeaderCell>
  );
}

export function ManageSharedLinksTableHeader({
  selectedCount,
  items,
  updateRecord,
  toggleSort,
  sort,
}) {
  return (
    <thead>
      <tr>
        <RelativePaddedHeaderCell scope="col">
          <TableRowCheckbox
            data-element-id="manage-shared-links-select-all-checkbox"
            type="checkbox"
            checked={selectedCount === items.length}
            onChange={(event) => {
              updateRecord(event.target.checked);
            }}
          />
        </RelativePaddedHeaderCell>
        <SortableHeaderCell
          elementId="manage-shared-links-sort-title-button"
          className="py-3.5"
          column="title"
          label={<Trans id="MHrjPM" /* Title */ />}
          sort={sort}
          toggleSort={toggleSort}
        />
        <SortableHeaderCell
          elementId="manage-shared-links-sort-created-button"
          className="py-3.5 w-[182px]"
          column="createdAt"
          label={<Trans id="4DIWvs" /* Shared At */ />}
          sort={sort}
          toggleSort={toggleSort}
        />
        <RelativeHeaderCell scope="col" />
      </tr>
    </thead>
  );
}
