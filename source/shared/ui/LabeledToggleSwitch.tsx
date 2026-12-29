import { ToggleDescription } from "./layout/ToggleDescription.tsx";
import { ToggleSwitchControl } from "./ToggleSwitchControl.tsx";

import type { Dispatch, ReactNode, SetStateAction } from "react";

interface LabeledToggleSwitchProps {
  locked?: boolean;
  label: ReactNode;
  description?: string;
  enabled: boolean | undefined;
  setEnabled?: Dispatch<SetStateAction<boolean>>;
  small?: boolean;
  "data-element-id": string;
  "data-element-key"?: string | number | bigint | symbol;
  className?: string;
}

export function LabeledToggleSwitch({
  locked,
  label,
  description,
  enabled,
  setEnabled,
  small,
  "data-element-id": elementID,
  "data-element-key": elementKey,
}: LabeledToggleSwitchProps) {
  return (
    <div
      data-element-id={elementID}
      data-element-key={elementKey}
      className="flex items-center justify-start"
    >
      <label className="inline-flex items-center justify-start w-full flex-shrink-0">
        <ToggleSwitchControl
          look="filled"
          size={small ? "small" : "medium"}
          locked={locked}
          enabled={enabled}
          setEnabled={setEnabled}
        />
        {label ? (
          <div className="w-full">
            <div className="ms-2">{label}</div>
            <ToggleDescription>{description}</ToggleDescription>
          </div>
        ) : null}
      </label>
    </div>
  );
}
