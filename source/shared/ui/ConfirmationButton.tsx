import { tooltip } from "./tooltip.ts";
import { Button, type ButtonProps } from "./Button.tsx";
import { LoadingSpinner } from "../icons/LoadingSpinner.tsx";
import { useLingui, Trans } from "@lingui/react";
import { useEffect, useRef, useState, type ReactNode } from "react";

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
  const { _: translate } = useLingui();
  const confirmContent =
    confirmText ||
    (() => (
      <span
        {...tooltip(translate("Click again to confirm"))}
        className="hover:underline font-semibold"
      >
        <Trans id="Sure?" />
      </span>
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
          (defaultText || (() => translate("Delete")))({
            disabled,
            loading,
          })}
      {loading && <LoadingSpinner />}
    </Button>
  );
}
