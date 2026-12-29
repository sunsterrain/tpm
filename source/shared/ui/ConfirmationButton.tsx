import { tooltip } from "./tooltip.ts";
import { Button } from "./Button.tsx";
import { LoadingSpinner } from "../icons/LoadingSpinner.tsx";
import { useLingui, Trans } from "@lingui/react";
import { useEffect, useRef, useState } from "react";
import { Text } from "./Text.tsx";
import type { ButtonProps } from "./Button.tsx";
import type { ReactNode } from "react";

type ConfirmationButtonProps = Omit<
  ButtonProps,
  | "type"
  | "onConfirmed"
  | "children"
  | "icon"
  | "className"
  | "disabled"
  | "defaultText"
  | "confirmText"
  | "loading"
  | "as"
> & {
  type?: "submit" | "button";
  onConfirmed?: (event?: any) => void;
  children?: ReactNode;
  icon?: ReactNode;
  className?: string;
  disabled?: any;
  defaultText?: any;
  confirmText?: any;
  loading?: boolean;
  as?: string;
};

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
}: ConfirmationButtonProps = {}) {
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
  const resetTimerRef = useRef<number | null>(null);
  useEffect(() => {
    if (isConfirming) {
      clearTimeout(resetTimerRef.current!);
      resetTimerRef.current = setTimeout(() => {
        setIsConfirming(false);
      }, 2000);
    }
    return () => clearTimeout(resetTimerRef.current!);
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
