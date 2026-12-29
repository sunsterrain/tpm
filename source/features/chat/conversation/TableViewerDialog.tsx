import { Box } from "../../../shared/ui/Box.tsx";
import { tooltip } from "../../../shared/ui/tooltip.ts";
import { OverlappingSquaresIcon } from "../../../shared/icons/OverlappingSquaresIcon.tsx";
import { CheckIcon } from "../../../shared/icons/CheckIcon.tsx";
import { useLingui } from "@lingui/react";
import { useRef, useState } from "react";
import { ExpandDiagonalIcon } from "../../../shared/icons/ExpandDiagonalIcon.tsx";
import { joinClassNames } from "../../../shared/utils/joinClassNames.ts";
import { TableViewerDialogView } from "./TableViewerDialogView.tsx";
import { TableActionButtons, TableActionsRow } from "./TableViewerDialogElements.tsx";
import { useCopyTable } from "./tableViewerDialogHelpers.ts";
import type { ComponentProps, ReactNode } from "react";

const buttonClassName =
  "inline-flex h-7 w-7 items-center justify-center rounded-md text-slate-500 transition-colors hover:bg-slate-200 hover:text-slate-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-500 dark:text-slate-400 dark:hover:bg-slate-700 dark:hover:text-white";

const ICON_CLASS_NAME = "h-3.5 w-3.5";
type TableViewerDialogProps = Omit<ComponentProps<"table">, "className" | "children"> & {
  className: string;
  children: ReactNode;
};

export function TableViewerDialog({ className, children, ...rest }: TableViewerDialogProps) {
  const { _ } = useLingui();
  const tableRef = useRef<HTMLTableElement | null>(null);
  const [showTableViewerDialog, setShowTableViewerDialog] = useState(false);
  const { copied, copyTable } = useCopyTable();
  const copyLabel = _(
    copied
      ? {
          id: "PiH3UR" /* Copied! */,
        }
      : {
          id: "Q-T9qu" /* Copy table */,
        },
  );
  return (
    <div data-element-id="table-block-panel" className="group/table">
      <TableActionsRow>
        <TableActionButtons>
          <button
            data-element-id="table-block-copy-button"
            type="button"
            onClick={() => copyTable(tableRef.current!)}
            aria-label={copyLabel}
            {...tooltip(copyLabel)}
            className={buttonClassName}
          >
            {copied ? <CheckIcon size="3.5" /> : <OverlappingSquaresIcon size="3.5" />}
          </button>
          <button
            data-element-id="table-block-expand-button"
            type="button"
            onClick={() => setShowTableViewerDialog(true)}
            aria-label={_({
              id: "JGwI_a" /* Expand table */,
            })}
            aria-haspopup="dialog"
            {...tooltip(
              _({
                id: "JGwI_a" /* Expand table */,
              }),
            )}
            className={buttonClassName}
          >
            <ExpandDiagonalIcon size="3.5" />
          </button>
        </TableActionButtons>
      </TableActionsRow>
      <Box overflow="auto" className="tm-table">
        <table ref={tableRef} className={joinClassNames(className, "mt-0")} {...rest}>
          {children}
        </table>
      </Box>
      {showTableViewerDialog ? (
        <TableViewerDialogView onClose={() => setShowTableViewerDialog(false)}>
          {children}
        </TableViewerDialogView>
      ) : null}
    </div>
  );
}
