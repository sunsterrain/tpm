import { joinClassNames } from "./joinClassNames.jsx";
import { Field, Label, Switch } from "@headlessui/react";
import { Text } from "../components/ui/Text.jsx";
import { Box } from "../components/ui/Box.jsx";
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
}) {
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
      <Switch
        dir="ltr"
        disabled={locked}
        checked={enabled}
        onChange={setEnabled}
        aria-label={ariaLabel}
        data-element-id={
          enabled ? "plugins-switch-enabled" : "plugins-switch-disabled"
        }
        className={joinClassNames(
          locked ? "opacity-50" : "",
          enabled
            ? "bg-[color:var(--brand-color,#2563eb)] border-transparent"
            : "bg-slate-100 border-slate-400 dark:bg-slate-950 dark:border-slate-600",
          size === "small" ? "h-6 w-10" : "h-8 w-12 ",
          "rtl:-scale-x-100 group cursor-default relative inline-flex items-center flex-shrink-0 rounded-full border transition-all duration-200 ease-in-out",
        )}
      >
        <Text
          aria-hidden="true"
          style={{
            transform: enabled ? "translateX(19px)" : "translateX(3px)",
          }}
          rounded="full"
          inlineBlock
          transition="all"
          clickThrough
          box={size === "small" ? "4" : "6"}
          className={joinClassNames(
            "transform ring-0 duration-200 ease-in-out",
            enabled ? "bg-white" : "bg-slate-600 dark:bg-slate-400",
          )}
        />
      </Switch>
    </Field>
  );
}
