import { Button } from "../../shared/ui/Button.tsx";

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
    <div className="flex flex-wrap gap-2 items-center justify-between p-3 border-t border-slate-900/10 dark:border-white/10">
      <p className="text-sm text-slate-600 dark:text-slate-300">
        <Trans
          id="Showing <0>{0}</0> to <1>{1}</1> of <2>{totalResult}</2> results"
          values={{
            0: Math.min(50 * pageIndex + 1, totalCount),
            1: Math.min((pageIndex + 1) * 50, totalCount),
            totalResult: totalCount,
          }}
          components={{
            0: <span className="font-medium" />,
            1: <span className="font-medium" />,
            2: <span className="font-medium" />,
          }}
        />
      </p>
      <div className="text-slate-600 dark:text-slate-300 flex gap-x-5 ms-auto">
        <TextButton
          data-element-id="cloud-files-first-page-button"
          onClick={() => changePage(0)}
          disabled={pageIndex < 1}
        >
          <DoubleChevronLeftIcon className="w-3.5 h-3.5 shrink-0" />
        </TextButton>
        <TextButton
          data-element-id="cloud-files-previous-page-button"
          onClick={() => changePage(pageIndex - 1)}
          disabled={pageIndex < 1}
        >
          <ChevronLeftIcon className="w-3 h-3 shrink-0" />
        </TextButton>
        {range(
          Math.max(0, Math.min(pageCount - 4, pageIndex - 2)),
          Math.min(pageCount, Math.max(4, pageIndex + 2)) + 1,
        ).map((item: number) => (
          <Button
            data-element-id="cloud-files-page-button"
            data-element-key={item}
            className={`text-sm hover:underline text-gray-600 dark:text-white ${pageIndex === item ? "font-bold" : ""}`}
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
          <ChevronRightIcon className="w-3 h-3 shrink-0" />
        </TextButton>
        <TextButton
          data-element-id="cloud-files-last-page-button"
          onClick={() => changePage(pageCount)}
          disabled={pageIndex > pageCount - 1}
        >
          <DoubleChevronRightIcon className="w-3.5 h-3.5 shrink-0" />
        </TextButton>
      </div>
    </div>
  );
}
