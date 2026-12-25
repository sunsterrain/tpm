import { Switch } from "@headlessui/react";
import { Stack } from "../components/ui/Stack.jsx";
import { Row } from "../components/ui/Row.jsx";
import { joinClassNames } from "./joinClassNames.jsx";

import { ToggleDescription } from "../components/layout/ToggleDescription.jsx";
import { ToggleKnob } from "../components/text/ToggleKnob.jsx";
import { SwitchLabel } from "./LabeledToggleSwitchElements.jsx";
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
      <SwitchLabel>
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
          <ToggleKnob
            aria-hidden="true"
            fill="white"
            transition="some"
            box={small ? "3" : "5"}
            className={joinClassNames(
              "transform shadow ring-0 duration-200 ease-in-out",
              enabled
                ? small
                  ? "translate-x-3"
                  : "translate-x-5"
                : "translate-x-0",
            )}
          />
        </Switch>
        {label ? (
          <Stack fullWidth>
            <div className="ms-2">{label}</div>
            <ToggleDescription>{description}</ToggleDescription>
          </Stack>
        ) : null}
      </SwitchLabel>
    </Row>
  );
}
