import { Box } from "./Box.jsx";
import { Stack } from "./Stack.jsx";
import { Row } from "./Row.jsx";
import { ToggleDescription } from "./layout/ToggleDescription.jsx";
import { ToggleSwitchControl } from "./ToggleSwitchControl.jsx";
import { SwitchLabel } from "./SwitchLabel.jsx";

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
