import type { ComponentProps, ReactNode } from "react";

import { joinClassNames } from "../../../shared/utils/joinClassNames.ts";

import { Button } from "../../../shared/ui/Button.tsx";
import { RelativePaddedHeaderCell } from "../../../shared/ui/common/RelativePaddedHeaderCell.tsx";
import { TableRowCheckbox } from "../ui/TableRowCheckbox.tsx";

import { Trans } from "@lingui/react";
import { ChevronDownIcon } from "@heroicons/react/20/solid";
import { RelativeHeaderCell } from "../../../shared/ui/common/RelativeHeaderCell.tsx";

type SortDirectionMarkProps = Omit<ComponentProps<"span">, "active" | "ascending"> & {
  active: string | boolean;
  ascending: boolean;
};

function SortDirectionMark({ active, ascending, ...props }: SortDirectionMarkProps) {
  return (
    <span
      className={`rounded ms-2 flex-none ${joinClassNames(
        active
          ? "text-gray-700 bg-gray-100 dark:bg-zinc-800 dark:text-white group-hover:bg-gray-200 dark:group-hover:bg-zinc-700"
          : "invisible text-gray-500 group-hover:visible",
        ascending ? "-scale-y-100" : "",
      )}`}
      {...props}
    />
  );
}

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
    <th
      className={`text-gray-900 dark:text-white text-sm font-semibold text-start px-3 ${className ?? ""}`}
      scope="col"
    >
      <Button
        data-element-id={elementId}
        type="button"
        className="inline-flex group"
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
    </th>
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
          label={<Trans id="Title" />}
          sort={sort}
          changeSort={changeSort}
        />
        <SortableHeaderCell
          elementId="manage-shared-links-sort-created-button"
          className="py-3.5 w-[182px]"
          column="createdAt"
          label={<Trans id="Shared At" />}
          sort={sort}
          changeSort={changeSort}
        />
        <RelativeHeaderCell scope="col" />
      </tr>
    </thead>
  );
}
