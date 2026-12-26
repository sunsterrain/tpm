import { RelativePaddedHeaderCell } from "../../shared/ui/common/RelativePaddedHeaderCell.jsx";
import { CheckboxField } from "../../shared/ui/fields/CheckboxField.jsx";
import { SemiboldHeaderCell } from "./ui/SemiboldHeaderCell.jsx";
import { resourceTypes } from "../backup/dataTypes.ts";
import { Trans } from "@lingui/react";
import { NoWrapHeaderCell } from "./ui/NoWrapHeaderCell.jsx";
import { Anchor } from "../../shared/ui/Anchor.jsx";
import { SortIndicator } from "./ui/SortIndicator.jsx";
import { RelativeHeaderCell } from "../../shared/ui/common/RelativeHeaderCell.jsx";

export function CloudFilesTableHeader({
  isBusy,
  selectedFileCount,
  files,
  updateSelectedFiles,
  dataType,
  changeSort,
  sort,
  showsDeletedFiles,
}) {
  return (
    <thead>
      <tr>
        <RelativePaddedHeaderCell scope="col">
          <CheckboxField
            data-element-id="cloud-files-select-all-checkbox"
            disabled={isBusy}
            type="checkbox"
            centered
            disabledOpacity="50"
            checked={selectedFileCount === files.length}
            onChange={(event) => {
              updateSelectedFiles(event.target.checked);
            }}
          />
        </RelativePaddedHeaderCell>
        <SemiboldHeaderCell scope="col">
          {dataType === resourceTypes.BLOB ? (
            <Trans id="J2eKUI" /* File */ />
          ) : (
            <Trans id="MHrjPM" /* Title */ />
          )}
        </SemiboldHeaderCell>
        <NoWrapHeaderCell scope="col">
          <Anchor
            data-element-id="cloud-files-sort-size-link"
            href="#"
            layout="inlineRow"
            gap="2"
            onClick={() => changeSort("size")}
          >
            <Trans id="Cj2Gtd" /* Size */ />
            <SortIndicator
              className="flex-none"
              active={sort.sortBy === "size" && sort.order}
              inactiveClassName="invisible text-gray-500"
              ascending={sort.order === "asc"}
            />
          </Anchor>
        </NoWrapHeaderCell>
        <NoWrapHeaderCell scope="col">
          <Anchor
            data-element-id="cloud-files-sort-date-link"
            href="#"
            layout="inlineRow"
            gap="2"
            onClick={() => (showsDeletedFiles ? changeSort("deletedAt") : changeSort("syncedAt"))}
          >
            {dataType === resourceTypes.BLOB ? (
              <Trans id="9Vfh5E" /* Uploaded At */ />
            ) : showsDeletedFiles ? (
              <Trans id="ffopwl" /* Deleted At */ />
            ) : (
              <Trans id="sP8i1e" /* Synced At */ />
            )}
            <SortIndicator
              className="flex-none"
              active={(sort.sortBy === "syncedAt" || sort.sortBy === "deletedAt") && sort.order}
              inactiveClassName="invisible"
              ascending={sort.order === "asc"}
            />
          </Anchor>
        </NoWrapHeaderCell>
        <RelativeHeaderCell scope="col" />
      </tr>
    </thead>
  );
}
