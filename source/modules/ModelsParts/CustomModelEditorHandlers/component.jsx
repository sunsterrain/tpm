import { LabeledToggleSwitch } from "../../ui/LabeledToggleSwitch.jsx";
import { MagicWandIcon } from "../../ChatStorage.jsx";
import { RadialSpinnerIcon } from "../../icons/RadialSpinnerIcon.jsx";
import { SidebarIconButton } from "../../ui/SidebarIconButton.jsx";
import { ProhibitedAndGridIcons } from "../../icons/ProhibitedAndGridIcons.jsx";
import { WarningTriangleIcon } from "../../icons/WarningTriangleIcon.jsx";
import { Stack } from "../../components/ui/Stack.jsx";
import { Row } from "../../components/ui/Row.jsx";
import { joinClassNames } from "../../ui/joinClassNames.jsx";
import "../../ChatUtilities.jsx";
import { Box } from "../../components/ui/Box.jsx";
import { Text } from "../../components/ui/Text.jsx";
export function component(
  { _, enabled2: enabled, locked, response },
  { key, enabled: enabled3, setEnabled, label, description, checkValue },
) {
  if (!enabled)
    return (
      <LabeledToggleSwitch
        data-element-id="custom-model-capability-checkbox"
        data-element-key={key}
        enabled={enabled3}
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
      <Stack
        layout="inline"
        align="center"
        justify="start"
        shrinkNone
        fullWidth
      >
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
            <Box fullWidth textSize="xs" tone="captionGray" ms="2">
              {description}
            </Box>
          ) : null}
        </Stack>
      </Stack>
    </Row>
  );
}
