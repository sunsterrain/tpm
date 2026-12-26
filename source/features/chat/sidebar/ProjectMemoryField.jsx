import { Column } from "../../../shared/ui/Column.jsx";
import { ProjectFieldHeading } from "./ProjectFieldHeading.jsx";
import { InlineRow } from "../../../shared/ui/InlineRow.jsx";
import { Trans } from "@lingui/react";
import { i18n } from "@lingui/core";
import { ConfigurableToggleSwitch } from "../../../shared/ui/ConfigurableToggleSwitch.jsx";
import { AmberNotice } from "../../../shared/ui/common/AmberNotice.jsx";

export function ProjectMemoryField({ memoryEnabled, setMemoryEnabled, locked, enableProject }) {
  return (
    <Column gap="2">
      <ProjectFieldHeading
        title={
          <InlineRow gap="1">
            <Trans id="v8o-Rn" /* Memory */ />
          </InlineRow>
        }
        description={i18n._({
          id: "rPHtpe" /* Allow this project to use memories shared across its chats. */,
        })}
      />
      <ConfigurableToggleSwitch
        data-element-id="project-settings-memory-toggle"
        className="w-full"
        allowShrink={true}
        size="small"
        labelClassName="text-sm font-medium"
        label={i18n._({
          id: "m66F3F" /* Use memory for this project */,
        })}
        enabled={memoryEnabled}
        setEnabled={setMemoryEnabled}
        locked={locked}
      />
      {enableProject ? null : (
        <AmberNotice>
          <Trans
            id="nQ0KdV" /* Project scoped memory is not enabled. Go to Memory > Settings and enable it to use this fe... */
          />
        </AmberNotice>
      )}
    </Column>
  );
}
