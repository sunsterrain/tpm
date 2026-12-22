import { LoadingSpinner } from "../icons/LoadingSpinner.jsx";
import { useLingui, Trans } from "@lingui/react";
import { useEffect, useRef, useState } from "react";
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
  const { _ } = useLingui();
  const confirmText2 =
    confirmText ||
    (() => (
      <Text
        data-tooltip-id="global"
        data-tooltip-content={_({
          id: "GdhD7H" /* Click again to confirm */,
        })}
        className="hover:underline"
        weight="semibold"
      >
        <Trans id="Aqw8Kb" /* Sure? */ />
      </Text>
    ));
  const [flag, setFlag] = useState(false);
  const ref = useRef(null);
  useEffect(() => {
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
            if (onConfirmed) {
              onConfirmed();
            }
            setFlag(false);
          } else setFlag(true);
        }
      }}
      className={className}
      {...rest}
    >
      {flag
        ? confirmText2({
            disabled,
            loading,
          })
        : children ||
          (
            defaultText ||
            (() =>
              _({
                id: "cnGeoo" /* Delete */,
              }))
          )({
            disabled,
            loading,
          })}
      {loading && <LoadingSpinner />}
    </button>
  );
}
