import { Button } from "../components/ui/Button.jsx";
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
        underlineOnHover
        weight="semibold"
      >
        <Trans id="Aqw8Kb" /* Sure? */ />
      </Text>
    ));
  const [isConfirming, setIsConfirming] = useState(false);
  const ref = useRef(null);
  useEffect(() => {
    if (isConfirming) {
      clearTimeout(ref.current);
      ref.current = setTimeout(() => {
        setIsConfirming(false);
      }, 2e3);
    }
    return () => clearTimeout(ref.current);
  }, [isConfirming]);
  return (
    <Button
      type={type}
      disabled={disabled}
      onClick={(event) => {
        event.stopPropagation();
        if (!disabled) {
          if (isConfirming) {
            if (onConfirmed) {
              onConfirmed();
            }
            setIsConfirming(false);
          } else setIsConfirming(true);
        }
      }}
      className={className}
      {...rest}
    >
      {isConfirming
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
    </Button>
  );
}
