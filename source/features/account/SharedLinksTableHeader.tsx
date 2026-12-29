import { RelativePaddedHeaderCell } from "../../shared/ui/common/RelativePaddedHeaderCell.tsx";
import { CheckboxField } from "../../shared/ui/fields/CheckboxField.tsx";
import { SemiboldHeaderCell } from "./ui/SemiboldHeaderCell.tsx";
import { Button } from "../../shared/ui/Button.tsx";
import { Trans } from "@lingui/react";
import { HeaderSortIndicator } from "./ui/HeaderSortIndicator.tsx";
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
        layout="inlineRow"
        gap="2"
        onClick={() => onSortChange(sortKey)}
      >
        {label}
        <HeaderSortIndicator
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
            centered
            checked={selectedCount === links.length}
            onChange={(event) => {
              selectAll(event.target.checked);
            }}
          />
        </RelativePaddedHeaderCell>
        <SortableHeaderCell
          elementId="shared-links-sort-title-button"
          sortKey="title"
          label={<Trans id="MHrjPM" /* Title */ />}
          inactiveClassName="invisible"
          sort={sort}
          onSortChange={changeSort}
        />
        <SortableHeaderCell
          elementId="shared-links-sort-date-button"
          sortKey="createdAt"
          label={<Trans id="4DIWvs" /* Shared At */ />}
          inactiveClassName="invisible text-gray-500"
          sort={sort}
          onSortChange={changeSort}
        />
        <RelativeHeaderCell scope="col" />
      </tr>
    </thead>
  );
}
