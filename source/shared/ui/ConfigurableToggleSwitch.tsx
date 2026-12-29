import { joinClassNames } from "../utils/joinClassNames.ts";
import { Field, Label } from "@headlessui/react";
import { Text } from "./Text.tsx";
import { Box } from "./Box.tsx";
import { ToggleSwitchControl } from "./ToggleSwitchControl.tsx";
import type { ComponentProps, Dispatch, ReactNode, SetStateAction } from "react";

type ConfigurableToggleSwitchProps = Omit<
  ComponentProps<typeof Field>,
  | "locked"
  | "label"
  | "labelOrder"
  | "enabled"
  | "setEnabled"
  | "className"
  | "labelClassName"
  | "description"
  | "size"
  | "allowShrink"
  | "ariaLabel"
> & {
  locked?: boolean;
  label?: ReactNode;
  labelOrder?: "last" | "first";
  enabled?: boolean;
  setEnabled?: Dispatch<SetStateAction<boolean>>;
  className?: string;
  labelClassName?: string;
  description?: string;
  size?: string;
  allowShrink?: boolean;
  ariaLabel?: string;
};

export function ConfigurableToggleSwitch({
  locked,
  label,
  labelOrder = "first",
  enabled,
  setEnabled,
  className,
  labelClassName = "text-sm font-normal",
  description,
  size = "medium",
  allowShrink = false,
  ariaLabel,
  ...rest
}: ConfigurableToggleSwitchProps) {
  return (
    <Field
      className={joinClassNames(
        className,
        "flex items-center gap-x-2",
        allowShrink ? "min-w-0" : "flex-shrink-0",
      )}
      style={{
        flexDirection: labelOrder === "first" ? "row" : "row-reverse",
      }}
      {...rest}
    >
      {label ? (
        <Label
          className={joinClassNames(
            labelClassName,
            locked ? "opacity-50" : "",
            "flex flex-col gap-0.5 w-full text-slate-900 leading-5 dark:text-white",
            allowShrink ? "min-w-0 overflow-hidden" : "",
          )}
        >
          {typeof label == "string" ? <span>{label}</span> : label}
          {description ? (
            typeof description == "string" ? (
              <Text tone="body" scale="sm" weight="normal">
                {description}
              </Text>
            ) : (
              <Box tone="body" textSize="sm" weight="normal">
                {description}
              </Box>
            )
          ) : null}
        </Label>
      ) : null}
      <ToggleSwitchControl
        look="outlined"
        size={size}
        locked={locked}
        enabled={enabled}
        setEnabled={setEnabled}
        ariaLabel={ariaLabel}
      />
    </Field>
  );
}
