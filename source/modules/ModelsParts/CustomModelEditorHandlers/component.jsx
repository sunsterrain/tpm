import { LabeledToggleSwitch } from "../../ui/LabeledToggleSwitch.jsx";
import { MagicWandIcon } from "../../ChatStorage.jsx";
import { RadialSpinnerIcon } from "../../icons/RadialSpinnerIcon.jsx";
import { SidebarIconButton } from "../../ui/SidebarIconButton.jsx";
import { ProhibitedAndGridIcons } from "../../icons/ProhibitedAndGridIcons.jsx";
import { WarningTriangleIcon } from "../../icons/WarningTriangleIcon.jsx";
import { Stack } from "../../components/ui/Stack.jsx";
import { Row } from "../../components/ui/Row.jsx";
import { joinClassNames } from "../../ChatUtilities.jsx";
export function component(
  { _, enabled2, locked, record2 },
  {
    key,
    enabled: enabled3,
    setEnabled: setEnabled3,
    label: label2,
    description,
    checkValue,
  },
) {
  if (!enabled2)
    return (
      <LabeledToggleSwitch
        data-element-id="custom-model-capability-checkbox"
        data-element-key={key}
        enabled={enabled3}
        setEnabled={setEnabled3}
        locked={locked}
        label={label2}
        description={description}
        key={key}
      />
    );
  let text3 =
      record2.status === "completed"
        ? checkValue === undefined
          ? "failed"
          : checkValue
            ? "supported"
            : "unsupported"
        : record2.status,
    value = {
      idle: {
        className: "text-slate-400 dark:text-slate-500",
        tooltip: _({
          id: "-1sr39",
        }),
        icon: <MagicWandIcon width={18} height={18} />,
      },
      testing: {
        className: "text-blue-600 dark:text-blue-400",
        tooltip: _({
          id: "iKvAeG",
        }),
        icon: <RadialSpinnerIcon width={18} height={18} />,
      },
      supported: {
        className: "text-green-600 dark:text-green-400",
        tooltip: _({
          id: "AYbtd_",
        }),
        icon: <SidebarIconButton width={18} height={18} />,
      },
      unsupported: {
        className: "text-red-600 dark:text-red-400",
        tooltip: _({
          id: "7aaD1O",
        }),
        icon: <ProhibitedAndGridIcons width={18} height={18} />,
      },
      failed: {
        className: "text-orange-600 dark:text-orange-400",
        tooltip: _({
          id: "-Bjgte",
        }),
        icon: <WarningTriangleIcon width={18} height={18} />,
      },
    }[text3];
  return (
    <Row justify="start" key={key}>
      <Stack
        layout="inline"
        align="center"
        justify="start"
        shrinkNone
        fullWidth
      >
        <span
          className={joinClassNames(
            "inline-flex shrink-0 h-6 w-11 items-center justify-center",
            value.className,
          )}
          data-tooltip-id="global"
          data-tooltip-content={value.tooltip}
          data-tooltip-place="top"
        >
          {value.icon}
        </span>
        <Stack fullWidth>
          <div className="ms-2">{label2}</div>
          {description ? (
            <div className="ms-2 text-gray-500 text-xs w-full">
              {description}
            </div>
          ) : null}
        </Stack>
      </Stack>
    </Row>
  );
}
