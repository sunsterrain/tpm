import { LoadingSpinner } from "../icons/LoadingSpinner.jsx";
import "react/jsx-runtime";
import { useLingui, Trans } from "@lingui/react";
import * as React from "react";
import { Text } from "../components/ui/Text.jsx";
export function ConfirmationButton({
  type = "button",
  onConfirmed,
  children,
  className,
  disabled,
  defaultText,
  confirmText,
  loading,
  ...rest
} = {}) {
  let { _: _ } = useLingui(),
    callback =
      confirmText ||
      (() => (
        <Text
          as="span"
          data-tooltip-id="global"
          data-tooltip-content={_({
            id: "GdhD7H",
          })}
          weight="semibold"
          className="hover:underline"
        >
          <Trans id="Aqw8Kb" />
        </Text>
      )),
    [flag, setFlag] = React.useState(false),
    ref = React.useRef(null);
  React.useEffect(() => {
    if (flag) {
      clearTimeout(ref.current);
      ref.current = setTimeout(() => {
        setFlag(false);
      }, 2e3);
    }
    return () => clearTimeout(ref.current);
  }, [flag]);
  return (
    <button
      type={type}
      disabled={disabled}
      onClick={(event) => {
        event.stopPropagation();
        if (!disabled) {
          if (flag) {
            onConfirmed && onConfirmed();
            setFlag(false);
          } else setFlag(true);
        }
      }}
      className={className}
      {...rest}
    >
      {flag
        ? callback({
            disabled,
            loading,
          })
        : children ||
          (
            defaultText ||
            (() =>
              _({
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
