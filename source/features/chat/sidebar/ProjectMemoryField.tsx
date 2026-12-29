import { ProjectFieldHeading } from "./ProjectFieldHeading.tsx";

import { Trans } from "@lingui/react";
import { i18n } from "@lingui/core";
import { ConfigurableToggleSwitch } from "../../../shared/ui/ConfigurableToggleSwitch.tsx";
import { AmberNotice } from "../../../shared/ui/common/AmberNotice.tsx";
import type { Dispatch, SetStateAction } from "react";

interface ProjectMemoryFieldProps {
  memoryEnabled: boolean;
  setMemoryEnabled: Dispatch<SetStateAction<boolean>>;
  locked: boolean;
  enableProject: boolean;
}

export function ProjectMemoryField({
  memoryEnabled,
  setMemoryEnabled,
  locked,
  enableProject,
}: ProjectMemoryFieldProps) {
  return (
    <div className="flex flex-col gap-2">
      <ProjectFieldHeading
        title={
          <span className="flex items-center gap-1">
            <Trans id="Memory" />
          </span>
        }
        description={i18n._("Allow this project to use memories shared across its chats.")}
      />
      <ConfigurableToggleSwitch
        data-element-id="project-settings-memory-toggle"
        className="w-full"
        allowShrink={true}
        size="small"
        labelClassName="text-sm font-medium"
        label={i18n._("Use memory for this project")}
        enabled={memoryEnabled}
        setEnabled={setMemoryEnabled}
        locked={locked}
      />
      {enableProject ? null : (
        <AmberNotice>
          <Trans id="Project scoped memory is not enabled. Go to Memory > Settings and enable it to use this feature." />
        </AmberNotice>
      )}
    </div>
  );
}
