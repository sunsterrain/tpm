import type { Translate } from "../../../shared/types/i18n.d.ts";

import { tooltip } from "../../../shared/ui/tooltip.ts";
import { LabeledToggleSwitch } from "../../../shared/ui/LabeledToggleSwitch.tsx";
import { MagicWandIcon } from "../../../shared/icons/MagicWandIcon.tsx";
import { RadialSpinnerIcon } from "../../../shared/icons/RadialSpinnerIcon.tsx";
import { SidebarIconButton } from "../../settings/ui/SidebarIconButton.tsx";
import { ProhibitedIcon } from "../../../shared/icons/ProhibitedIcon.tsx";
import { WarningTriangleIcon } from "../../../shared/icons/WarningTriangleIcon.tsx";

import { joinClassNames } from "../../../shared/utils/joinClassNames.ts";

import { ToggleDescription } from "../../../shared/ui/layout/ToggleDescription.tsx";

import type { Dispatch, Key, ReactNode, SetStateAction } from "react";

interface RenderModelCapabilityCheckboxInput {
  translate?: Translate;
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
  { translate, capabilitiesAutoCheck, locked, testResponse }: RenderModelCapabilityCheckboxInput,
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
  const getStatus = () => {
    if (testResponse.status !== "completed") return testResponse.status;
    if (checkValue === undefined) return "failed";
    return checkValue ? "supported" : "unsupported";
  };
  const status = getStatus();
  const statusDetails = (
    {
      idle: {
        className: "text-slate-400 dark:text-slate-500",
        tooltip: translate!("Auto-checks on save"),
        icon: <MagicWandIcon width={18} height={18} />,
      },
      testing: {
        className: "text-blue-600 dark:text-blue-400",
        tooltip: translate!("Checking"),
        icon: <RadialSpinnerIcon width={18} height={18} />,
      },
      supported: {
        className: "text-green-600 dark:text-green-400",
        tooltip: translate!("Supported"),
        icon: <SidebarIconButton width={18} height={18} />,
      },
      unsupported: {
        className: "text-red-600 dark:text-red-400",
        tooltip: translate!("Not supported"),
        icon: <ProhibitedIcon width={18} height={18} />,
      },
      failed: {
        className: "text-orange-600 dark:text-orange-400",
        tooltip: translate!("Check failed"),
        icon: <WarningTriangleIcon width={18} height={18} />,
      },
    } as Record<string, any>
  )[status];
  return (
    <div className="flex items-center justify-start" key={key}>
      <div className="inline-flex items-center justify-start flex-shrink-0 w-full">
        <span
          className={`inline-flex items-center justify-center shrink-0 w-11 ${joinClassNames("h-6", statusDetails.className) ?? ""}`}
          {...tooltip(statusDetails.tooltip, { place: "top" })}
        >
          {statusDetails.icon}
        </span>
        <div className="w-full">
          <div className="ms-2">{label}</div>
          {description ? <ToggleDescription>{description}</ToggleDescription> : null}
        </div>
      </div>
    </div>
  );
}
