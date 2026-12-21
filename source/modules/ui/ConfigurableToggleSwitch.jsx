import { JoinClassNames } from "./JoinClassNames.jsx";
import "react/jsx-runtime";
import { Field, Label, Switch } from "@headlessui/react";
import { Text } from "../components/ui/Text.jsx";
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
      className={JoinClassNames(
        className,
        "flex items-center gap-x-2",
        allowShrink ? "min-w-0" : "flex-shrink-0",
      )}
      style={{
        flexDirection: "first" === labelOrder ? "row" : "row-reverse",
      }}
      {...rest}
    >
      {label ? (
        <Label
          className={JoinClassNames(
            labelClassName,
            locked ? "opacity-50" : "",
            "flex flex-col gap-0.5 w-full text-slate-900 leading-5 dark:text-white",
            allowShrink ? "min-w-0 overflow-hidden" : "",
          )}
        >
          {"string" == typeof label ? <span>{label}</span> : label}
          {description ? (
            "string" == typeof description ? (
              <Text as="span" tone="body" scale="sm" className="font-normal">
                {description}
              </Text>
            ) : (
              <div className="text-slate-600 text-sm font-normal dark:text-slate-400">
                {description}
              </div>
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
        className={JoinClassNames(
          locked ? "opacity-50" : "",
          enabled
            ? "bg-[color:var(--brand-color,#2563eb)] border-transparent"
            : "bg-slate-100 border-slate-400 dark:bg-slate-950 dark:border-slate-600",
          "small" === size ? "h-6 w-10" : "h-8 w-12 ",
          "rtl:-scale-x-100 group cursor-default relative inline-flex items-center flex-shrink-0 rounded-full border transition-all duration-200 ease-in-out",
        )}
      >
        <span
          aria-hidden="true"
          style={{
            transform: enabled ? "translateX(19px)" : "translateX(3px)",
          }}
          className={JoinClassNames(
            enabled ? "bg-white" : "bg-slate-600 dark:bg-slate-400",
            "small" === size ? "h-4 w-4" : "h-6 w-6",
            "pointer-events-none inline-block transition-all transform rounded-full ring-0 duration-200 ease-in-out",
          )}
        />
      </Switch>
    </Field>
  );
}
