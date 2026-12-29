import { Button } from "../../shared/ui/Button.tsx";
import { CloudFilesPaginationRow, FileActionLinks } from "./CloudFilesTableElements.tsx";
import { Text } from "../../shared/ui/Text.tsx";
import { Trans } from "@lingui/react";
import { TextButton } from "./ui/TextButton.tsx";
import { DoubleChevronLeftIcon } from "../../shared/icons/DoubleChevronLeftIcon.tsx";
import { ChevronLeftIcon } from "../../shared/icons/ChevronLeftIcon.tsx";
import range from "lodash/range";
import { ChevronRightIcon } from "../../shared/icons/ChevronRightIcon.tsx";
import { DoubleChevronRightIcon } from "../../shared/icons/DoubleChevronRightIcon.tsx";

interface CloudFilesPaginationProps {
  pageIndex: number;
  totalCount: number;
  changePage: (page: number) => void;
  pageCount: number;
}

export function CloudFilesPagination({
  pageIndex,
  totalCount,
  changePage,
  pageCount,
}: CloudFilesPaginationProps) {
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
          <DoubleChevronLeftIcon size="3.5" noShrink />
        </TextButton>
        <TextButton
          data-element-id="cloud-files-previous-page-button"
          onClick={() => changePage(pageIndex - 1)}
          disabled={pageIndex < 1}
        >
          <ChevronLeftIcon size="3" noShrink />
        </TextButton>
        {range(
          Math.max(0, Math.min(pageCount - 4, pageIndex - 2)),
          Math.min(pageCount, Math.max(4, pageIndex + 2)) + 1,
        ).map((item: number) => (
          <Button
            data-element-id="cloud-files-page-button"
            data-element-key={item}
            scale="sm"
            underlineOnHover
            weight={pageIndex === item ? "bold" : undefined}
            className="text-gray-600 dark:text-white"
            onClick={() => changePage(item)}
            key={item}
          >
            {item + 1}
          </Button>
        ))}
        <TextButton
          data-element-id="cloud-files-next-page-button"
          onClick={() => changePage(pageIndex + 1)}
          disabled={pageIndex > pageCount - 1}
        >
          <ChevronRightIcon size="3" noShrink />
        </TextButton>
        <TextButton
          data-element-id="cloud-files-last-page-button"
          onClick={() => changePage(pageCount)}
          disabled={pageIndex > pageCount - 1}
        >
          <DoubleChevronRightIcon size="3.5" noShrink />
        </TextButton>
      </FileActionLinks>
    </CloudFilesPaginationRow>
  );
}
