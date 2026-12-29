import { RelativePaddedHeaderCell } from "../../shared/ui/common/RelativePaddedHeaderCell.tsx";
import { CheckboxField } from "../../shared/ui/fields/CheckboxField.tsx";
import { SemiboldHeaderCell } from "./ui/SemiboldHeaderCell.tsx";
import { resourceTypes } from "../backup/dataTypes.ts";
import { Trans } from "@lingui/react";
import { NoWrapHeaderCell } from "./ui/NoWrapHeaderCell.tsx";

import { SortIndicator } from "./ui/SortIndicator.tsx";
import { RelativeHeaderCell } from "../../shared/ui/common/RelativeHeaderCell.tsx";

interface CloudFilesTableHeaderProps {
  isBusy: boolean;
  selectedFileCount: number;
  files: File[];
  updateSelectedFiles: (isSelected: boolean) => void;
  dataType: string;
  changeSort: (sortBy: string) => void;
  sort: { sortBy: string; order: string };
  showsDeletedFiles: boolean;
}

export function CloudFilesTableHeader({
  isBusy,
  selectedFileCount,
  files,
  updateSelectedFiles,
  dataType,
  changeSort,
  sort,
  showsDeletedFiles,
}: CloudFilesTableHeaderProps) {
  return (
    <thead>
      <tr>
        <RelativePaddedHeaderCell scope="col">
          <CheckboxField
            data-element-id="cloud-files-select-all-checkbox"
            disabled={isBusy}
            type="checkbox"
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 disabled:opacity-50"
            checked={selectedFileCount === files.length}
            onChange={(event) => {
              updateSelectedFiles(event.target.checked);
            }}
          />
        </RelativePaddedHeaderCell>
        <SemiboldHeaderCell scope="col">
          {dataType === resourceTypes.BLOB ? <Trans id="File" /> : <Trans id="Title" />}
        </SemiboldHeaderCell>
        <NoWrapHeaderCell scope="col">
          <a
            data-element-id="cloud-files-sort-size-link"
            href="#"
            className="inline-flex items-center gap-2"
            onClick={() => changeSort("size")}
          >
            <Trans id="Size" />
            <SortIndicator
              className="flex-none"
              active={sort.sortBy === "size" && sort.order}
              inactiveClassName="invisible text-gray-500"
              ascending={sort.order === "asc"}
            />
          </a>
        </NoWrapHeaderCell>
        <NoWrapHeaderCell scope="col">
          <a
            data-element-id="cloud-files-sort-date-link"
            href="#"
            className="inline-flex items-center gap-2"
            onClick={() => (showsDeletedFiles ? changeSort("deletedAt") : changeSort("syncedAt"))}
          >
            {dataType === resourceTypes.BLOB ? (
              <Trans id="Uploaded At" />
            ) : showsDeletedFiles ? (
              <Trans id="Deleted At" />
            ) : (
              <Trans id="Synced At" />
            )}
            <SortIndicator
              className="flex-none"
              active={(sort.sortBy === "syncedAt" || sort.sortBy === "deletedAt") && sort.order}
              inactiveClassName="invisible"
              ascending={sort.order === "asc"}
            />
          </a>
        </NoWrapHeaderCell>
        <RelativeHeaderCell scope="col" />
      </tr>
    </thead>
  );
}
