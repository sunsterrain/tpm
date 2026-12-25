import { LabeledToggleSwitch } from "../../../shared/ui/LabeledToggleSwitch.jsx";
import { MagicWandIcon } from "../../../services/storage/ChatStorage.jsx";
import { RadialSpinnerIcon } from "../../../shared/icons/RadialSpinnerIcon.jsx";
import { SidebarIconButton } from "../../../shared/ui/SidebarIconButton.jsx";
import { ProhibitedAndGridIcons } from "../../../shared/icons/ProhibitedAndGridIcons.jsx";
import { WarningTriangleIcon } from "../../../shared/icons/WarningTriangleIcon.jsx";
import { Stack } from "../../../shared/ui/Stack.jsx";
import { Row } from "../../../shared/ui/Row.jsx";
import { joinClassNames } from "../../../shared/utils/joinClassNames.js";
import { Text } from "../../../shared/ui/Text.jsx";
import { ToggleDescription } from "../../../shared/ui/layout/ToggleDescription.jsx";
import { ModelEditorTitleGroup } from "./ModelEditorTitleGroup.jsx";

export function component(
  { _, capabilitiesAutoCheck, locked, response },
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
    response.status === "completed"
      ? checkValue === undefined
        ? "failed"
        : checkValue
          ? "supported"
          : "unsupported"
      : response.status;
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
      icon: <ProhibitedAndGridIcons width={18} height={18} />,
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
          data-tooltip-id="global"
          data-tooltip-content={statusDetails.tooltip}
          data-tooltip-place="top"
        >
          {statusDetails.icon}
        </Text>
        <Stack fullWidth>
          <div className="ms-2">{label}</div>
          {description ? (
            <ToggleDescription>{description}</ToggleDescription>
          ) : null}
        </Stack>
      </ModelEditorTitleGroup>
    </Row>
  );
}
