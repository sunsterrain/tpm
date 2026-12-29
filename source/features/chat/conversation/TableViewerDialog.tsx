import { tooltip } from "../../../shared/ui/tooltip.ts";
import { OverlappingSquaresIcon } from "../../../shared/icons/OverlappingSquaresIcon.tsx";
import { CheckIcon } from "../../../shared/icons/CheckIcon.tsx";
import { useLingui } from "@lingui/react";
import { useRef, useState, type ComponentProps, type ReactNode } from "react";
import { ExpandDiagonalIcon } from "../../../shared/icons/ExpandDiagonalIcon.tsx";
import { joinClassNames } from "../../../shared/utils/joinClassNames.ts";
import { TableViewerDialogView } from "./TableViewerDialogView.tsx";

import { useCopyTable } from "./tableViewerDialogHelpers.ts";

function TableActionButtons(props: ComponentProps<"div">) {
  return (
    <div
      className="flex items-center gap-0.5 transition-opacity pointer-events-none opacity-0 group-hover/table:pointer-events-auto group-hover/table:opacity-100 group-focus-within/table:pointer-events-auto group-focus-within/table:opacity-100 [@media(hover:none)]:pointer-events-auto [@media(hover:none)]:opacity-100"
      {...props}
    />
  );
}

const buttonClassName =
  "inline-flex h-7 w-7 items-center justify-center rounded-md text-slate-500 transition-colors hover:bg-slate-200 hover:text-slate-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-500 dark:text-slate-400 dark:hover:bg-slate-700 dark:hover:text-white";

type TableViewerDialogProps = Omit<ComponentProps<"table">, "className" | "children"> & {
  className: string;
  children: ReactNode;
};

export function TableViewerDialog({ className, children, ...rest }: TableViewerDialogProps) {
  const { _: translate } = useLingui();
  const tableRef = useRef<HTMLTableElement | null>(null);
  const [showTableViewerDialog, setShowTableViewerDialog] = useState(false);
  const { copied, copyTable } = useCopyTable();
  const copyLabel = translate(
    copied
      ? {
          id: "Copied!",
        }
      : {
          id: "Copy table",
        },
  );
  return (
    <div data-element-id="table-block-panel" className="group/table">
      <div className="flex items-end h-[1.75em] justify-end pb-1 print:invisible">
        <TableActionButtons>
          <button
            data-element-id="table-block-copy-button"
            type="button"
            onClick={() => copyTable(tableRef.current!)}
            aria-label={copyLabel}
            {...tooltip(copyLabel)}
            className={buttonClassName}
          >
            {copied ? (
              <CheckIcon className="w-3.5 h-3.5" />
            ) : (
              <OverlappingSquaresIcon className="w-3.5 h-3.5" />
            )}
          </button>
          <button
            data-element-id="table-block-expand-button"
            type="button"
            onClick={() => setShowTableViewerDialog(true)}
            aria-label={translate("Expand table")}
            aria-haspopup="dialog"
            {...tooltip(translate("Expand table"))}
            className={buttonClassName}
          >
            <ExpandDiagonalIcon className="w-3.5 h-3.5" />
          </button>
        </TableActionButtons>
      </div>
      <div className="overflow-auto tm-table">
        <table ref={tableRef} className={joinClassNames(className, "mt-0")} {...rest}>
          {children}
        </table>
      </div>
      {showTableViewerDialog ? (
        <TableViewerDialogView onClose={() => setShowTableViewerDialog(false)}>
          {children}
        </TableViewerDialogView>
      ) : null}
    </div>
  );
}
