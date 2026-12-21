import { LoadingSpinner } from "../icons/LoadingSpinner.jsx";
import "react/jsx-runtime";
import { useLingui, Trans } from "@lingui/react";
import * as React from "react";
export function ConfirmationButton({
  type = "button",
  onConfirmed,
  children,
  className,
  disabled,
  defaultText,
  confirmText,
  loading,
  ...x
} = {}) {
  let { _: m } = useLingui(),
    h =
      confirmText ||
      (() => (
        <span
          data-tooltip-id="global"
          data-tooltip-content={m({
            id: "GdhD7H",
          })}
          className="hover:underline font-semibold"
        >
          <Trans id="Aqw8Kb" />
        </span>
      )),
    [b, g] = React.useState(false),
    p = React.useRef(null);
  React.useEffect(() => {
    if (b) {
      clearTimeout(p.current);
      p.current = setTimeout(() => {
        g(false);
      }, 2e3);
    }
    return () => clearTimeout(p.current);
  }, [b]);
  return (
    <button
      type={type}
      disabled={disabled}
      onClick={(e) => {
        e.stopPropagation();
        if (!disabled) {
          if (b) {
            onConfirmed && onConfirmed();
            g(false);
          } else g(true);
        }
      }}
      className={className}
      {...x}
    >
      {b
        ? h({
            disabled,
            loading,
          })
        : children ||
          (
            defaultText ||
            (() =>
              m({
                id: "cnGeoo",
              }))
          )({
            disabled,
            loading,
          })}
      {loading && <LoadingSpinner />}
    </button>
  );
}
