import type { Translate } from "../../../../shared/types";
import { PluginsEditorSectionItem } from "../PluginsEditorSectionItem.tsx";
import { SettingsSectionSummary } from "../../ui/SettingsSectionSummary.tsx";
import { Trans } from "@lingui/react";
import { IndentedFormSection } from "../../ui/IndentedFormSection.tsx";
import { MutedText } from "../../../../shared/ui/MutedText.tsx";
import { PluginsPermissionCheckboxView } from "../../PluginStoreElements.tsx";
import type { Dispatch, SetStateAction } from "react";

interface PluginPermissionsSectionProps {
  permissions: string[];
  _: Translate;
  setPermissions: Dispatch<SetStateAction<string[]>>;
  loading: boolean;
  readOnly: boolean | undefined;
}

/** What user data the plugin may read. */
export function PluginPermissionsSection({
  permissions,
  _,
  setPermissions,
  loading,
  readOnly,
}: PluginPermissionsSectionProps) {
  return (
    <PluginsEditorSectionItem data-element-key="permissions">
      <SettingsSectionSummary title={<Trans id="9cDpsw" /* Permissions */ />}>
        {permissions.length ? (
          <Trans
            id="dB_Iw4"
            /* {0} permissions */ values={{
              0: permissions.length,
            }}
          />
        ) : (
          _({
            id: "EdQY6l" /* None */,
          })
        )}
      </SettingsSectionSummary>
      <IndentedFormSection>
        <MutedText>
          <Trans
            id="iYKV2o" /* Allow plugin code to access some user data during the conversation. You can use this to re... */
          />
        </MutedText>
        <PluginsPermissionCheckboxView
          permissions={permissions}
          setPermissions={setPermissions}
          disabled={(loading || readOnly)!}
        />
      </IndentedFormSection>
    </PluginsEditorSectionItem>
  );
}
