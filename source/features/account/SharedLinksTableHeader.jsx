import { RelativePaddedHeaderCell } from "../../shared/ui/common/RelativePaddedHeaderCell.jsx";
import { CheckboxField } from "../../shared/ui/fields/CheckboxField.jsx";
import { SemiboldHeaderCell } from "./ui/SemiboldHeaderCell.jsx";
import { Button } from "../../shared/ui/Button.jsx";
import { Trans } from "@lingui/react";
import { HeaderSortIndicator } from "./ui/HeaderSortIndicator.jsx";
import { RelativeHeaderCell } from "../../shared/ui/common/RelativeHeaderCell.jsx";

function SortableHeaderCell({ elementId, sortKey, label, inactiveClassName, sort, onSortChange }) {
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

export function SharedLinksTableHeader({
  selectedCount,
  sortedItems,
  selectAll,
  changeSort,
  sort,
}) {
  return (
    <thead>
      <tr>
        <RelativePaddedHeaderCell scope="col">
          <CheckboxField
            data-element-id="shared-links-select-all-checkbox"
            type="checkbox"
            centered
            checked={selectedCount === sortedItems.length}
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
