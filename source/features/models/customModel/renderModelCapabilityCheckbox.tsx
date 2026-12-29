import { Box } from "../../../shared/ui/Box.tsx";
import { tooltip } from "../../../shared/ui/tooltip.ts";
import { LabeledToggleSwitch } from "../../../shared/ui/LabeledToggleSwitch.tsx";
import { MagicWandIcon } from "../../../shared/icons/MagicWandIcon.tsx";
import { RadialSpinnerIcon } from "../../../shared/icons/RadialSpinnerIcon.tsx";
import { SidebarIconButton } from "../../settings/ui/SidebarIconButton.tsx";
import { ProhibitedIcon } from "../../../shared/icons/ProhibitedIcon.tsx";
import { WarningTriangleIcon } from "../../../shared/icons/WarningTriangleIcon.tsx";
import { Stack } from "../../../shared/ui/Stack.tsx";
import { Row } from "../../../shared/ui/Row.tsx";
import { joinClassNames } from "../../../shared/utils/joinClassNames.ts";
import { Text } from "../../../shared/ui/Text.tsx";
import { ToggleDescription } from "../../../shared/ui/layout/ToggleDescription.tsx";
import type { StackProps } from "../../../shared/ui/Stack.tsx";
import type { Dispatch, Key, ReactNode, SetStateAction } from "react";

function ModelEditorTitleGroup(props: StackProps) {
  return <Stack layout="inline" align="center" justify="start" shrinkNone fullWidth {...props} />;
}

interface RenderModelCapabilityCheckboxInput {
  _?: (value: { id: string }) => any;
  capabilitiesAutoCheck?: boolean;
  locked?: boolean;
  testResponse?: any;
}

interface RenderModelCapabilityCheckboxInput2 {
  key?: Key;
  enabled?: boolean;
  setEnabled?: Dispatch<SetStateAction<boolean>>;
  label?: ReactNode;
  description?: string;
  checkValue?: any;
}

export function renderModelCapabilityCheckbox(
  { _, capabilitiesAutoCheck, locked, testResponse }: RenderModelCapabilityCheckboxInput,
  { key, enabled, setEnabled, label, description, checkValue }: RenderModelCapabilityCheckboxInput2,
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
  const statusDetails = (
    {
      idle: {
        className: "text-slate-400 dark:text-slate-500",
        tooltip: _!({
          id: "-1sr39" /* Auto-checks on save */,
        }),
        icon: <MagicWandIcon width={18} height={18} />,
      },
      testing: {
        className: "text-blue-600 dark:text-blue-400",
        tooltip: _!({
          id: "iKvAeG" /* Checking */,
        }),
        icon: <RadialSpinnerIcon width={18} height={18} />,
      },
      supported: {
        className: "text-green-600 dark:text-green-400",
        tooltip: _!({
          id: "AYbtd_" /* Supported */,
        }),
        icon: <SidebarIconButton width={18} height={18} />,
      },
      unsupported: {
        className: "text-red-600 dark:text-red-400",
        tooltip: _!({
          id: "7aaD1O" /* Not supported */,
        }),
        icon: <ProhibitedIcon width={18} height={18} />,
      },
      failed: {
        className: "text-orange-600 dark:text-orange-400",
        tooltip: _!({
          id: "-Bjgte" /* Check failed */,
        }),
        icon: <WarningTriangleIcon width={18} height={18} />,
      },
    } as Record<string, any>
  )[status];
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
