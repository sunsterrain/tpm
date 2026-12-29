import { Box } from "./Box.tsx";
import { Stack } from "./Stack.tsx";
import { Row } from "./Row.tsx";
import { ToggleDescription } from "./layout/ToggleDescription.tsx";
import { ToggleSwitchControl } from "./ToggleSwitchControl.tsx";
import { Label } from "./Label.tsx";
import type { StackProps } from "./Stack.tsx";
import type { Dispatch, ReactNode, SetStateAction } from "react";

function SwitchLabel(props: StackProps) {
  return <Label layout="inline" align="center" justify="start" fullWidth shrinkNone {...props} />;
}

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
    <Row data-element-id={elementID} data-element-key={elementKey} justify="start">
      <SwitchLabel>
        <ToggleSwitchControl
          look="filled"
          size={small ? "small" : "medium"}
          locked={locked}
          enabled={enabled}
          setEnabled={setEnabled}
        />
        {label ? (
          <Stack fullWidth>
            <Box ms="2">{label}</Box>
            <ToggleDescription>{description}</ToggleDescription>
          </Stack>
        ) : null}
      </SwitchLabel>
    </Row>
  );
}
