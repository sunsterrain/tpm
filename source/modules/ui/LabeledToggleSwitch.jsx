import { Switch } from "@headlessui/react";
import { Stack } from "../components/ui/Stack.jsx";
import { Row } from "../components/ui/Row.jsx";
import { joinClassNames } from "./joinClassNames.jsx";
export function LabeledToggleSwitch({
  locked,
  label,
  description,
  enabled,
  setEnabled,
  small,
  "data-element-id": elementID,
  "data-element-key": elementKey,
}) {
  return (
    <Row
      data-element-id={elementID}
      data-element-key={elementKey}
      justify="start"
    >
      <label className="inline-flex items-center justify-start flex-shrink-0 w-full">
        <Switch
          dir="ltr"
          disabled={locked}
          checked={enabled}
          onChange={setEnabled}
          data-element-id={
            enabled ? "plugins-switch-enabled" : "plugins-switch-disabled"
          }
          className={joinClassNames(
            locked ? "opacity-50" : "",
            enabled
              ? "bg-blue-600"
              : "custom-plugins-switch-disabled-state bg-gray-200  dark:bg-zinc-700",
            small ? "h-4 w-7" : "h-6 w-11",
            "rtl:-scale-x-100 cursor-default relative inline-flex flex-shrink-0 rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-blue-600 focus:ring-offset-2",
          )}
        >
          <span
            aria-hidden="true"
            className={joinClassNames(
              enabled
                ? small
                  ? "translate-x-3"
                  : "translate-x-5"
                : "translate-x-0",
              small ? "h-3 w-3" : "h-5 w-5",
              "pointer-events-none inline-block transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out",
            )}
          />
        </Switch>
        {label ? (
          <Stack fullWidth>
            <div className="ms-2">{label}</div>
            <div className="ms-2 text-gray-500 text-xs w-full">
              {description}
            </div>
          </Stack>
        ) : null}
      </label>
    </Row>
  );
}
