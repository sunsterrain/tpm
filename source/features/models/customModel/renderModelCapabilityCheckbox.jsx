import { Box } from "../../../shared/ui/Box.jsx";
import { tooltip } from "../../../shared/ui/tooltip.ts";
import { LabeledToggleSwitch } from "../../../shared/ui/LabeledToggleSwitch.jsx";
import { MagicWandIcon } from "../../../shared/icons/MagicWandIcon.jsx";
import { RadialSpinnerIcon } from "../../../shared/icons/RadialSpinnerIcon.jsx";
import { SidebarIconButton } from "../../settings/ui/SidebarIconButton.jsx";
import { ProhibitedIcon } from "../../../shared/icons/ProhibitedIcon.jsx";
import { WarningTriangleIcon } from "../../../shared/icons/WarningTriangleIcon.jsx";
import { Stack } from "../../../shared/ui/Stack.jsx";
import { Row } from "../../../shared/ui/Row.jsx";
import { joinClassNames } from "../../../shared/utils/joinClassNames.ts";
import { Text } from "../../../shared/ui/Text.jsx";
import { ToggleDescription } from "../../../shared/ui/layout/ToggleDescription.jsx";
import { ModelEditorTitleGroup } from "./ModelEditorTitleGroup.jsx";

export function renderModelCapabilityCheckbox(
  { _, capabilitiesAutoCheck, locked, testResponse },
  { key, enabled, setEnabled, label, description, checkValue },
) {
  if (!capabilitiesAutoCheck)
    return (
      <LabeledToggleSwitch
        data-element-id="custom-model-capability-checkbox"
        data-element-key={key}
        enabled={enabled}
        setEnabled={setEnabled}
        locked={locked}
        label={label}
        description={description}
        key={key}
      />
    );
  const status =
    testResponse.status === "completed"
      ? checkValue === undefined
        ? "failed"
        : checkValue
          ? "supported"
          : "unsupported"
      : testResponse.status;
  const statusDetails = {
    idle: {
      className: "text-slate-400 dark:text-slate-500",
      tooltip: _({
        id: "-1sr39" /* Auto-checks on save */,
      }),
      icon: <MagicWandIcon width={18} height={18} />,
    },
    testing: {
      className: "text-blue-600 dark:text-blue-400",
      tooltip: _({
        id: "iKvAeG" /* Checking */,
      }),
      icon: <RadialSpinnerIcon width={18} height={18} />,
    },
    supported: {
      className: "text-green-600 dark:text-green-400",
      tooltip: _({
        id: "AYbtd_" /* Supported */,
      }),
      icon: <SidebarIconButton width={18} height={18} />,
    },
    unsupported: {
      className: "text-red-600 dark:text-red-400",
      tooltip: _({
        id: "7aaD1O" /* Not supported */,
      }),
      icon: <ProhibitedIcon width={18} height={18} />,
    },
    failed: {
      className: "text-orange-600 dark:text-orange-400",
      tooltip: _({
        id: "-Bjgte" /* Check failed */,
      }),
      icon: <WarningTriangleIcon width={18} height={18} />,
    },
  }[status];
  return (
    <Row justify="start" key={key}>
      <ModelEditorTitleGroup>
        <Text
          layout="inlineCenter"
          noShrink
          w="11"
          className={joinClassNames("h-6", statusDetails.className)}
          {...tooltip(statusDetails.tooltip, { place: "top" })}
        >
          {statusDetails.icon}
        </Text>
        <Stack fullWidth>
          <Box ms="2">{label}</Box>
          {description ? <ToggleDescription>{description}</ToggleDescription> : null}
        </Stack>
      </ModelEditorTitleGroup>
    </Row>
  );
}
