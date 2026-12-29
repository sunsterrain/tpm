import { SortIndicator } from "./ui/SortIndicator.tsx";
import { RelativePaddedHeaderCell } from "../../shared/ui/common/RelativePaddedHeaderCell.tsx";
import { CheckboxField } from "../../shared/ui/fields/CheckboxField.tsx";
import { SemiboldHeaderCell } from "./ui/SemiboldHeaderCell.tsx";
import { Button } from "../../shared/ui/Button.tsx";
import { Trans } from "@lingui/react";

import { RelativeHeaderCell } from "../../shared/ui/common/RelativeHeaderCell.tsx";
import type { ReactNode } from "react";

interface SortableHeaderCellProps {
  elementId: string;
  sortKey: string;
  label: ReactNode;
  inactiveClassName: string;
  sort: { sortBy: string; order: string };
  onSortChange: (sortBy: string) => void;
}

function SortableHeaderCell({
  elementId,
  sortKey,
  label,
  inactiveClassName,
  sort,
  onSortChange,
}: SortableHeaderCellProps) {
  return (
    <SemiboldHeaderCell scope="col">
      <Button
        data-element-id={elementId}
        type="button"
        className="inline-flex items-center gap-2"
        onClick={() => onSortChange(sortKey)}
      >
        {label}
        <SortIndicator
          className="ms-2 flex-none rounded"
          active={sort.sortBy === sortKey && sort.order}
          inactiveClassName={inactiveClassName}
          ascending={sort.order === "asc"}
        />
      </Button>
    </SemiboldHeaderCell>
  );
}

interface SharedLinksTableHeaderProps {
  selectedCount: number;
  links: any[];
  selectAll: (checked: boolean) => void;
  changeSort: (sortBy: string) => void;
  sort: { sortBy: string; order: string };
}

export function SharedLinksTableHeader({
  selectedCount,
  links,
  selectAll,
  changeSort,
  sort,
}: SharedLinksTableHeaderProps) {
  return (
    <thead>
      <tr>
        <RelativePaddedHeaderCell scope="col">
          <CheckboxField
            data-element-id="shared-links-select-all-checkbox"
            type="checkbox"
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
            checked={selectedCount === links.length}
            onChange={(event) => {
              selectAll(event.target.checked);
            }}
          />
        </RelativePaddedHeaderCell>
        <SortableHeaderCell
          elementId="shared-links-sort-title-button"
          sortKey="title"
          label={<Trans id="Title" />}
          inactiveClassName="invisible"
          sort={sort}
          onSortChange={changeSort}
        />
        <SortableHeaderCell
          elementId="shared-links-sort-date-button"
          sortKey="createdAt"
          label={<Trans id="Shared At" />}
          inactiveClassName="invisible text-gray-500"
          sort={sort}
          onSortChange={changeSort}
        />
        <RelativeHeaderCell scope="col" />
      </tr>
    </thead>
  );
}
