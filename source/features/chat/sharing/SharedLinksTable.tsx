import type { ReactNode } from "react";
import { Trans } from "@lingui/react";
import { ChevronDownIcon } from "@heroicons/react/20/solid";
import { getSharedResourceURL } from "../../backup/dataTypes.ts";
import { LoadingSpinner } from "../../../shared/icons/LoadingSpinner.tsx";
import { Button } from "../../../shared/ui/Button.tsx";
import { ConfirmationButton } from "../../../shared/ui/ConfirmationButton.tsx";
import { GrayTableCell } from "../../../shared/ui/common/GrayTableCell.tsx";
import { NarrowTableCell } from "../../../shared/ui/common/NarrowTableCell.tsx";
import { RelativeHeaderCell } from "../../../shared/ui/common/RelativeHeaderCell.tsx";
import { RelativePaddedCell } from "../../../shared/ui/common/RelativePaddedCell.tsx";
import { RelativePaddedHeaderCell } from "../../../shared/ui/common/RelativePaddedHeaderCell.tsx";
import { CheckboxField } from "../../../shared/ui/fields/CheckboxField.tsx";
import { LoadingOverlay } from "../../../shared/ui/layout/LoadingOverlay.tsx";
import { joinClassNames } from "../../../shared/utils/joinClassNames.ts";
import { TableRowCheckbox } from "../ui/TableRowCheckbox.tsx";
import type { useSharedLinks } from "./useSharedLinks.tsx";

/** The same table in the two places that show it: the settings page and the chat dialog. */
const tableLooks = {
  settings: {
    ids: {
      selectAll: "shared-links-select-all-checkbox",
      sortTitle: "shared-links-sort-title-button",
      sortDate: "shared-links-sort-date-button",
      row: "shared-links-item",
      rowCheckbox: "shared-links-item-checkbox",
      openLink: "shared-links-item-open-link",
      deleteButton: "shared-links-item-delete-button",
    },
    Checkbox: CheckboxField,
    checkbox: "absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2",
    headerCell: "font-semibold px-3 py-3.5 text-start text-sm text-slate-900 dark:text-white",
    dateHeaderCell: "",
    sortButton: "inline-flex items-center gap-2",
    sortMark: "ms-2 flex-none rounded",
    sortMarkActive: "text-slate-600 dark:text-slate-300",
    sortMarkIdle: { title: "invisible", createdAt: "invisible text-gray-500" },
    sortIcon: "w-3.5 h-3.5 shrink-0",
    body: "divide-y divide-slate-100 dark:divide-white/5",
    row: "transition-all cursor-pointer",
    rowSelected: "bg-slate-900/10 dark:bg-white/10",
    rowIdle: "hover:bg-slate-900/5 dark:hover:bg-white/5",
    title: "text-sm text-slate-900 dark:text-white",
    date: "whitespace-nowrap p-3 text-sm text-slate-500 dark:text-slate-400",
    openLink:
      "dark:text-blue-400 hover:underline text-blue-600 font-semibold disabled:pointer-events-none disabled:text-gray-400",
    deleteButton: "text-red-600 dark:text-red-400",
  },
  dialog: {
    ids: {
      selectAll: "manage-shared-links-select-all-checkbox",
      sortTitle: "manage-shared-links-sort-title-button",
      sortDate: "manage-shared-links-sort-created-button",
      row: "manage-shared-links-item",
      rowCheckbox: "manage-shared-links-item-checkbox",
      openLink: "manage-shared-links-item-open-link",
      deleteButton: "manage-shared-links-item-delete-button",
    },
    Checkbox: TableRowCheckbox,
    checkbox: undefined,
    headerCell: "text-gray-900 dark:text-white text-sm font-semibold text-start px-3 py-3.5",
    dateHeaderCell: "w-[182px]",
    sortButton: "inline-flex group",
    sortMark: "rounded ms-2 flex-none",
    sortMarkActive:
      "text-gray-700 bg-gray-100 dark:bg-zinc-800 dark:text-white group-hover:bg-gray-200 dark:group-hover:bg-zinc-700",
    sortMarkIdle: {
      title: "invisible text-gray-500 group-hover:visible",
      createdAt: "invisible text-gray-500 group-hover:visible",
    },
    sortIcon: "h-5 w-5",
    body: "divide-y divide-gray-200 dark:divide-gray-800",
    row: "cursor-pointer",
    rowSelected: "bg-blue-50 dark:bg-gray-900",
    rowIdle: "hover:bg-gray-50 dark:hover:bg-zinc-900",
    title: "text-gray-900 dark:text-white font-medium",
    date: "text-gray-500 text-sm px-3 py-4 whitespace-nowrap",
    openLink: "flex items-center text-blue-500 font-semibold gap-1 justify-center hover:underline",
    deleteButton: "text-red-500 min-w-[44px]",
  },
};

interface SharedLinksTableProps {
  look: keyof typeof tableLooks;
  sharedLinks: ReturnType<typeof useSharedLinks>;
}

/** Head and body of the shared links table; put it inside a `<table>`. */
export function SharedLinksTable({ look, sharedLinks }: SharedLinksTableProps) {
  const styles = tableLooks[look];
  const { Checkbox, ids } = styles;
  const { links, selectedCount, selectAll } = sharedLinks;
  return (
    <>
      <thead>
        <tr>
          <RelativePaddedHeaderCell scope="col">
            <Checkbox
              data-element-id={ids.selectAll}
              type="checkbox"
              className={styles.checkbox}
              checked={selectedCount === links.length}
              onChange={(event) => {
                selectAll(event.target.checked);
              }}
            />
          </RelativePaddedHeaderCell>
          <SortableHeaderCell
            look={look}
            sharedLinks={sharedLinks}
            elementId={ids.sortTitle}
            column="title"
            label={<Trans id="Title" />}
          />
          <SortableHeaderCell
            look={look}
            sharedLinks={sharedLinks}
            elementId={ids.sortDate}
            className={styles.dateHeaderCell}
            column="createdAt"
            label={<Trans id="Shared At" />}
          />
          <RelativeHeaderCell scope="col" />
        </tr>
      </thead>
      <tbody className={styles.body}>
        {links.map((link: any) => (
          <SharedLinkRow look={look} sharedLinks={sharedLinks} link={link} key={link.id} />
        ))}
      </tbody>
    </>
  );
}

interface SortableHeaderCellProps extends SharedLinksTableProps {
  elementId: string;
  column: "title" | "createdAt";
  label: ReactNode;
  className?: string;
}

/** Column title that sorts the table; the arrow turns with the direction. */
function SortableHeaderCell({
  look,
  sharedLinks,
  elementId,
  column,
  label,
  className,
}: SortableHeaderCellProps) {
  const styles = tableLooks[look];
  const { sort, changeSort } = sharedLinks;
  return (
    <th className={joinClassNames(styles.headerCell, className)} scope="col">
      <Button
        data-element-id={elementId}
        type="button"
        className={styles.sortButton}
        onClick={() => changeSort(column)}
      >
        {label}
        <span
          className={joinClassNames(
            styles.sortMark,
            sort.sortBy === column && sort.order
              ? styles.sortMarkActive
              : styles.sortMarkIdle[column],
            sort.order === "asc" ? "-scale-y-100" : "",
          )}
        >
          <ChevronDownIcon className={styles.sortIcon} aria-hidden="true" />
        </span>
      </Button>
    </th>
  );
}

function SharedLinkRow({ look, sharedLinks, link }: SharedLinksTableProps & { link: any }) {
  const styles = tableLooks[look];
  const { Checkbox, ids } = styles;
  const {
    selectedIDs,
    toggleSelected,
    shareType,
    deletingItemID,
    setDeletingItemID,
    deleteSharedLinks,
  } = sharedLinks;
  const isDeleting = deletingItemID === link.id;
  return (
    <tr
      className={joinClassNames(
        styles.row,
        selectedIDs[link.id] ? styles.rowSelected : styles.rowIdle,
      )}
      data-element-id={ids.row}
      data-element-key={link.id}
      onClick={() => toggleSelected(link.id)}
    >
      <RelativePaddedCell>
        <Checkbox
          data-element-id={ids.rowCheckbox}
          type="checkbox"
          className={styles.checkbox}
          checked={selectedIDs[link.id]}
          onChange={(event) => {
            event.stopPropagation();
            toggleSelected(link.id);
          }}
        />
      </RelativePaddedCell>
      <GrayTableCell>
        <p className={styles.title}>{link.title}</p>
      </GrayTableCell>
      <td className={styles.date}>{new Date(link.createdAt).toLocaleString()}</td>
      <NarrowTableCell>
        <div className="flex items-center justify-end space-x-4">
          <div>
            <a
              className={styles.openLink}
              data-element-id={ids.openLink}
              href={getSharedResourceURL(shareType, link)}
              target="_blank"
              onClick={(event) => event.stopPropagation()}
            >
              <Trans id="Access" />
            </a>
          </div>
          <div className="relative">
            {isDeleting && (
              <LoadingOverlay>
                <LoadingSpinner />
              </LoadingOverlay>
            )}
            <ConfirmationButton
              data-element-id={ids.deleteButton}
              variant="linkStrong"
              className={joinClassNames(styles.deleteButton, isDeleting ? "opacity-0" : "")}
              onConfirmed={async () => {
                setDeletingItemID(link.id);
                await deleteSharedLinks({ ids: [link.id] });
                setDeletingItemID(null);
              }}
            >
              <Trans id="Delete" />
            </ConfirmationButton>
          </div>
        </div>
      </NarrowTableCell>
    </tr>
  );
}
