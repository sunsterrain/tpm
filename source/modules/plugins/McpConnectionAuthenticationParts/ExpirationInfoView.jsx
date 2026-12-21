import { WarningTriangleIcon } from "../../icons/WarningTriangleIcon.jsx";
import { useLingui, Trans } from "@lingui/react";
import * as ReactJsxRuntime from "react/jsx-runtime";
export function ExpirationInfoView({ expirationInfo }) {
  let { _: s } = useLingui();
  if (!expirationInfo) return null;
  let { remainingTime } = expirationInfo;
  return (
    <span
      data-tooltip-id="global"
      data-tooltip-content={s({
        id: "2YNPhJ",
      })}
      className="ms-2 inline-flex items-center gap-1"
    >
      {expirationInfo.isExpired ? (
        <ReactJsxRuntime.Fragment>
          <WarningTriangleIcon className="w-3 h-3 text-yellow-500" />
          <span className="text-yellow-600 dark:text-yellow-400">
            <Trans id="M1RnFv" />
          </span>
        </ReactJsxRuntime.Fragment>
      ) : (
        <span className="text-gray-600 dark:text-gray-400">
          <Trans
            id="N4l-VD"
            values={{
              remainingTime,
            }}
          />
        </span>
      )}
    </span>
  );
}
