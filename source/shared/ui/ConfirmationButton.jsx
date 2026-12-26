import { tooltip } from "./tooltip.js";
import { Button } from "./Button.jsx";
import { LoadingSpinner } from "../icons/LoadingSpinner.jsx";
import { useLingui, Trans } from "@lingui/react";
import { useEffect, useRef, useState } from "react";
import { Text } from "./Text.jsx";

export function ConfirmationButton({
  type = "button",
  onConfirmed,
  children,
  icon,
  className,
  disabled,
  defaultText,
  confirmText,
  loading,
  ...rest
} = {}) {
  const { _ } = useLingui();
  const confirmContent =
    confirmText ||
    (() => (
      <Text
        {...tooltip(
          _({
            id: "GdhD7H" /* Click again to confirm */,
          }),
        )}
        underlineOnHover
        weight="semibold"
      >
        <Trans id="Aqw8Kb" /* Sure? */ />
      </Text>
    ));
  const [isConfirming, setIsConfirming] = useState(false);
  const resetTimerRef = useRef(null);
  useEffect(() => {
    if (isConfirming) {
      clearTimeout(resetTimerRef.current);
      resetTimerRef.current = setTimeout(() => {
        setIsConfirming(false);
      }, 2000);
    }
    return () => clearTimeout(resetTimerRef.current);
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
        ? confirmContent({
            disabled,
            loading,
          })
        : (icon ? (
            <>
              {icon}
              <span>{children}</span>
            </>
          ) : (
            children
          )) ||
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
