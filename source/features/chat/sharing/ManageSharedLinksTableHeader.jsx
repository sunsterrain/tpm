import { SortDirectionMark } from "./ManageSharedLinksTableHeaderElements.jsx";
import { Button } from "../../../shared/ui/Button.jsx";
import { RelativePaddedHeaderCell } from "../../../shared/ui/common/RelativePaddedHeaderCell.jsx";
import { TableRowCheckbox } from "../ui/TableRowCheckbox.jsx";
import { SharedLinksHeaderCell } from "../ui/SharedLinksHeaderCell.jsx";
import { Trans } from "@lingui/react";
import { ChevronDownIcon } from "@heroicons/react/20/solid";
import { RelativeHeaderCell } from "../../../shared/ui/common/RelativeHeaderCell.jsx";

/** Column title that sorts the table; the arrow shows on hover or while sorted. */
function SortableHeaderCell({ elementId, className, column, label, sort, changeSort }) {
  return (
    <SharedLinksHeaderCell scope="col" className={className}>
      <Button
        data-element-id={elementId}
        type="button"
        layout="inline"
        group
        onClick={() => changeSort(column)}
      >
        {label}
        <SortDirectionMark
          active={sort.sortBy === column && sort.order}
          ascending={sort.order === "asc"}
        >
          <ChevronDownIcon className="h-5 w-5" aria-hidden="true" />
        </SortDirectionMark>
      </Button>
    </SharedLinksHeaderCell>
  );
}

export function ManageSharedLinksTableHeader({
  selectedCount,
  links,
  selectAll,
  changeSort,
  sort,
}) {
  return (
    <thead>
      <tr>
        <RelativePaddedHeaderCell scope="col">
          <TableRowCheckbox
            data-element-id="manage-shared-links-select-all-checkbox"
            type="checkbox"
            checked={selectedCount === links.length}
            onChange={(event) => {
              selectAll(event.target.checked);
            }}
          />
        </RelativePaddedHeaderCell>
        <SortableHeaderCell
          elementId="manage-shared-links-sort-title-button"
          className="py-3.5"
          column="title"
          label={<Trans id="MHrjPM" /* Title */ />}
          sort={sort}
          changeSort={changeSort}
        />
        <SortableHeaderCell
          elementId="manage-shared-links-sort-created-button"
          className="py-3.5 w-[182px]"
          column="createdAt"
          label={<Trans id="4DIWvs" /* Shared At */ />}
          sort={sort}
          changeSort={changeSort}
        />
        <RelativeHeaderCell scope="col" />
      </tr>
    </thead>
  );
}
