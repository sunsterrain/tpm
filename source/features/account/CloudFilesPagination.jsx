import { CloudFilesPaginationRow, FileActionLinks } from "./CloudFilesTableElements.jsx";
import { Text } from "../../shared/ui/Text.jsx";
import { Trans } from "@lingui/react";
import { TextButton } from "./ui/TextButton.jsx";
import { DoubleChevronLeftIcon } from "../../shared/icons/DoubleChevronLeftIcon.jsx";
import { ChevronLeftIcon } from "../../shared/icons/ChevronLeftIcon.jsx";
import range from "lodash/range";
import { joinClassNames } from "../../shared/utils/joinClassNames.js";
import { ChevronRightIcon } from "../../shared/icons/ChevronRightIcon.jsx";
import { DoubleChevronRightIcon } from "../../shared/icons/DoubleChevronRightIcon.jsx";

export function CloudFilesPagination({ pageIndex, totalCount, changePage, pageCount }) {
  return (
    <CloudFilesPaginationRow>
      <Text as="p" scale="sm" tone="bodyLight">
        <Trans
          id="pRcxFW"
          /* Showing <0>{0}</0> to <1>{1}</1> of <2>{totalResult}</2> results */ values={{
            0: Math.min(50 * pageIndex + 1, totalCount),
            1: Math.min((pageIndex + 1) * 50, totalCount),
            totalResult: totalCount,
          }}
          components={{
            0: <Text weight="medium" />,
            1: <Text weight="medium" />,
            2: <Text weight="medium" />,
          }}
        />
      </Text>
      <FileActionLinks>
        <TextButton
          data-element-id="cloud-files-first-page-button"
          onClick={() => changePage(0)}
          disabled={pageIndex < 1}
        >
          <DoubleChevronLeftIcon className="h-3.5 w-3.5 shrink-0" />
        </TextButton>
        <TextButton
          data-element-id="cloud-files-previous-page-button"
          onClick={() => changePage(pageIndex - 1)}
          disabled={pageIndex < 1}
        >
          <ChevronLeftIcon className="h-3 w-3 shrink-0" />
        </TextButton>
        {range(
          Math.max(0, Math.min(pageCount - 4, pageIndex - 2)),
          Math.min(pageCount, Math.max(4, pageIndex + 2)) + 1,
        ).map((item) => (
          <button
            data-element-id="cloud-files-page-button"
            data-element-key={item}
            className={joinClassNames(
              "hover:underline text-gray-600 text-sm dark:text-white",
              pageIndex === item ? "font-bold" : "",
            )}
            onClick={() => changePage(item)}
            key={item}
          >
            {item + 1}
          </button>
        ))}
        <TextButton
          data-element-id="cloud-files-next-page-button"
          onClick={() => changePage(pageIndex + 1)}
          disabled={pageIndex > pageCount - 1}
        >
          <ChevronRightIcon className="h-3 w-3 shrink-0" />
        </TextButton>
        <TextButton
          data-element-id="cloud-files-last-page-button"
          onClick={() => changePage(pageCount)}
          disabled={pageIndex > pageCount - 1}
        >
          <DoubleChevronRightIcon className="h-3.5 w-3.5 shrink-0" />
        </TextButton>
      </FileActionLinks>
    </CloudFilesPaginationRow>
  );
}
