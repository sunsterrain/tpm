import { SortDirectionMark } from "./ManageSharedLinksTableHeaderElements.tsx";
import { Button } from "../../../shared/ui/Button.tsx";
import { RelativePaddedHeaderCell } from "../../../shared/ui/common/RelativePaddedHeaderCell.tsx";
import { TableRowCheckbox } from "../ui/TableRowCheckbox.tsx";
import { SharedLinksHeaderCell } from "../ui/SharedLinksHeaderCell.tsx";
import { Trans } from "@lingui/react";
import { ChevronDownIcon } from "@heroicons/react/20/solid";
import { RelativeHeaderCell } from "../../../shared/ui/common/RelativeHeaderCell.tsx";
import type { ReactNode } from "react";

interface SortableHeaderCellProps {
  elementId: string;
  className: string;
  column: string;
  label: ReactNode;
  sort: { sortBy: string; order: string };
  changeSort: (sortBy: string) => void;
}

/** Column title that sorts the table; the arrow shows on hover or while sorted. */
function SortableHeaderCell({
  elementId,
  className,
  column,
  label,
  sort,
  changeSort,
}: SortableHeaderCellProps) {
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

interface ManageSharedLinksTableHeaderProps {
  selectedCount: number;
  links: any[];
  selectAll: (checked: boolean) => void;
  changeSort: (sortBy: string) => void;
  sort: { sortBy: string; order: string };
}

export function ManageSharedLinksTableHeader({
  selectedCount,
  links,
  selectAll,
  changeSort,
  sort,
}: ManageSharedLinksTableHeaderProps) {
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
