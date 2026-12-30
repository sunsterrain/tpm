import { PLUGIN_PERMISSION_OPTIONS } from "../../../../shared/constants/ApplicationConstants.ts";

import { LabeledCheckbox } from "../../../../shared/ui/LabeledCheckbox.tsx";

import { ThemedBadge } from "../../../../shared/ui/ThemedBadge.tsx";
import type { Translate } from "../../../../shared/types";
import { PluginsEditorSectionItem } from "../PluginsEditorSectionItem.tsx";
import { SettingsSectionSummary } from "../../ui/SettingsSectionSummary.tsx";
import { Trans } from "@lingui/react";
import { IndentedFormSection } from "../../ui/IndentedFormSection.tsx";

import type { Dispatch, SetStateAction } from "react";
import { HelpText } from "../../../../shared/ui/HelpText.tsx";

interface PluginPermissionsSectionProps {
  permissions: string[];
  translate: Translate;
  setPermissions: Dispatch<SetStateAction<string[]>>;
  loading: boolean;
  readOnly: boolean | undefined;
}

/** What user data the plugin may read. */
export function PluginPermissionsSection({
  permissions,
  translate,
  setPermissions,
  loading,
  readOnly,
}: PluginPermissionsSectionProps) {
  return (
    <PluginsEditorSectionItem data-element-key="permissions">
      <SettingsSectionSummary title={<Trans id="Permissions" />}>
        {permissions.length ? (
          <Trans
            id="{0, plural, one {# permission} other {# permissions}}"
            values={{
              0: permissions.length,
            }}
          />
        ) : (
          translate("None")
        )}
      </SettingsSectionSummary>
      <IndentedFormSection>
        <HelpText as="div">
          <Trans id="Allow plugin code to access some user data during the conversation. You can use this to read user messages or attachments to enhance your plugin functionality. Users will be asked to grant permission when the plugin is first used." />
        </HelpText>
        <PluginsPermissionCheckboxView
          permissions={permissions}
          setPermissions={setPermissions}
          disabled={(loading || readOnly)!}
        />
      </IndentedFormSection>
    </PluginsEditorSectionItem>
  );
}

interface PluginsPermissionCheckboxViewProps {
  permissions: string[];
  setPermissions: Dispatch<SetStateAction<string[]>>;
  disabled: boolean;
}

function PluginsPermissionCheckboxView({
  permissions,
  setPermissions,
  disabled,
}: PluginsPermissionCheckboxViewProps) {
  if (PLUGIN_PERMISSION_OPTIONS.length === 0) return null;
  return (
    <div className="space-y-4">
      {PLUGIN_PERMISSION_OPTIONS.map((item) => (
        <LabeledCheckbox
          data-element-id="plugins-permission-checkbox"
          data-element-key={item.id}
          checked={(permissions || []).includes(item.id)}
          onChange={() => {
            const id = item.id;
            if ((permissions || []).includes(id)) {
              setPermissions((permissions || []).filter((permission) => permission !== id));
            } else {
              setPermissions([...(permissions || []), id]);
            }
          }}
          disabled={disabled}
          containerClassName="items-start"
          labelClassName="text-sm"
          label={
            <span className="flex items-center gap-2 flex-wrap">
              <span>{item.label}</span>
              <ThemedBadge
                theme="default-light"
                className="font-mono dark:bg-white/10 dark:text-white"
              >
                {item.id}
              </ThemedBadge>
            </span>
          }
          description={item.description}
          key={item.id}
        />
      ))}
    </div>
  );
}
