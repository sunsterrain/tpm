import { OverlappingSquaresIcon } from "../../../shared/icons/OverlappingSquaresIcon.jsx";
import { CheckIcon } from "../../../shared/icons/CheckIcon.jsx";
import { useLingui } from "@lingui/react";
import { useRef, useState } from "react";
import { ExpandDiagonalIcon } from "../../../shared/ui/CodeBlock.jsx";
import { joinClassNames } from "../../../shared/utils/joinClassNames.js";
import { TableViewerDialogView } from "./TableViewerDialogView.jsx";
import {
  TableActionButtons,
  TableActionsRow,
} from "./TableViewerDialogElements.jsx";
import { useCopyTable } from "./tableViewerDialogHelpers.js";

const buttonClassName =
  "inline-flex h-7 w-7 items-center justify-center rounded-md text-slate-500 transition-colors hover:bg-slate-200 hover:text-slate-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-500 dark:text-slate-400 dark:hover:bg-slate-700 dark:hover:text-white";

const className2 = "h-3.5 w-3.5";
export function TableViewerDialog({ className, children, ...rest }) {
  const { _ } = useLingui();
  const tableRef = useRef(null);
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
            onClick={() => copyTable(tableRef.current)}
            aria-label={copyLabel}
            data-tooltip-id="global"
            data-tooltip-content={copyLabel}
            className={buttonClassName}
          >
            {copied ? (
              <CheckIcon className={className2} />
            ) : (
              <OverlappingSquaresIcon className={className2} />
            )}
          </button>
          <button
            data-element-id="table-block-expand-button"
            type="button"
            onClick={() => setShowTableViewerDialog(true)}
            aria-label={_({
              id: "JGwI_a" /* Expand table */,
            })}
            aria-haspopup="dialog"
            data-tooltip-id="global"
            data-tooltip-content={_({
              id: "JGwI_a" /* Expand table */,
            })}
            className={buttonClassName}
          >
            <ExpandDiagonalIcon className={className2} />
          </button>
        </TableActionButtons>
      </TableActionsRow>
      <div className="overflow-auto tm-table">
        <table
          ref={tableRef}
          className={joinClassNames(className, "mt-0")}
          {...rest}
        >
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
