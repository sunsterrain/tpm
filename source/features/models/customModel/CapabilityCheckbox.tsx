import { useLingui } from "@lingui/react";

import { tooltip } from "../../../shared/ui/tooltip.ts";
import { LabeledToggleSwitch } from "../../../shared/ui/LabeledToggleSwitch.tsx";
import { MagicWandIcon } from "../../../shared/icons/MagicWandIcon.tsx";
import { RadialSpinnerIcon } from "../../../shared/icons/RadialSpinnerIcon.tsx";
import { SidebarIconButton } from "../../settings/ui/SidebarIconButton.tsx";
import { ProhibitedIcon } from "../../../shared/icons/ProhibitedIcon.tsx";
import { WarningTriangleIcon } from "../../../shared/icons/WarningTriangleIcon.tsx";

import { joinClassNames } from "../../../shared/utils/joinClassNames.ts";

import { ToggleDescription } from "../../../shared/ui/layout/ToggleDescription.tsx";

import type { Dispatch, ReactNode, SetStateAction } from "react";
import type { useCustomModelForm } from "./useCustomModelForm.ts";

interface CapabilityCheckboxProps {
  /** The form of the custom model: says whether features are tested on save, and the test result. */
  form: Pick<ReturnType<typeof useCustomModelForm>, "capabilitiesAutoCheck" | "testResponse">;
  locked: boolean;
  id: string;
  enabled: boolean;
  setEnabled: Dispatch<SetStateAction<boolean>>;
  label: ReactNode;
  description?: string;
  /** What the test found: `true` supported, `false` not supported, `undefined` unknown. */
  checkValue: boolean | undefined;
}

/** One feature of a custom model: a switch, or its test status when features are tested on save. */
export function CapabilityCheckbox({
  form: { capabilitiesAutoCheck, testResponse },
  locked,
  id,
  enabled,
  setEnabled,
  label,
  description,
  checkValue,
}: CapabilityCheckboxProps) {
  const { _: translate } = useLingui();
  if (!capabilitiesAutoCheck)
    return (
      <LabeledToggleSwitch
        data-element-id="custom-model-capability-checkbox"
        data-element-key={id}
        enabled={enabled}
        setEnabled={setEnabled}
        locked={locked}
        label={label}
        description={description}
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
        tooltip: translate("Auto-checks on save"),
        icon: <MagicWandIcon width={18} height={18} />,
      },
      testing: {
        className: "text-blue-600 dark:text-blue-400",
        tooltip: translate("Checking"),
        icon: <RadialSpinnerIcon width={18} height={18} />,
      },
      supported: {
        className: "text-green-600 dark:text-green-400",
        tooltip: translate("Supported"),
        icon: <SidebarIconButton width={18} height={18} />,
      },
      unsupported: {
        className: "text-red-600 dark:text-red-400",
        tooltip: translate("Not supported"),
        icon: <ProhibitedIcon width={18} height={18} />,
      },
      failed: {
        className: "text-orange-600 dark:text-orange-400",
        tooltip: translate("Check failed"),
        icon: <WarningTriangleIcon width={18} height={18} />,
      },
    } as Record<string, any>
  )[status];
  return (
    <div className="flex items-center justify-start">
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
