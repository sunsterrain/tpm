import { TextLinkButton } from "../../../../shared/ui/TextLinkButton.tsx";
import type { Translate } from "../../../../shared/types";
import { PluginsEditorSectionItem } from "../PluginsEditorSectionItem.tsx";
import { SettingsSectionSummary } from "../../ui/SettingsSectionSummary.tsx";
import { Trans } from "@lingui/react";
import { tryParseJson } from "../../../../shared/utils/data.ts";
import { IndentedFormSection } from "../../ui/IndentedFormSection.tsx";

import { InlineLink } from "../../../../shared/ui/InlineLink.tsx";

import { EXAMPLE_USER_SETTINGS, validateUserSettings } from "../../pluginDefinitions.ts";
import { StyledTextarea } from "../../../../shared/ui/StyledTextarea.tsx";
import { ParserOverridingErrorMessageView } from "../../ParserOverridingErrorMessageView.tsx";
import type { Dispatch, SetStateAction } from "react";
import { HelpText } from "../../../../shared/ui/HelpText.tsx";

interface PluginUserSettingsSectionProps {
  userSettingsJSON: string | null;
  translate: Translate;
  links: any;
  setUserSettingsJSON: Dispatch<SetStateAction<string | null>>;
  loading: boolean;
  readOnly: boolean | undefined;
}

/** Settings each user fills in, written as JSON. */
export function PluginUserSettingsSection({
  userSettingsJSON,
  translate,
  links,
  setUserSettingsJSON,
  loading,
  readOnly,
}: PluginUserSettingsSectionProps) {
  return (
    <PluginsEditorSectionItem data-element-key="user-settings">
      <SettingsSectionSummary title={<Trans id="User settings" />}>
        {tryParseJson(userSettingsJSON)?.length ? (
          <Trans
            id="{0, plural, one {# setting} other {# settings}}"
            values={{
              0: tryParseJson(userSettingsJSON).length,
            }}
          />
        ) : (
          translate("None")
        )}
      </SettingsSectionSummary>
      <IndentedFormSection>
        <HelpText as="div">
          <Trans
            id="User-specific settings that will be passed to the plugin when it is called. Must be a valid JSON. <0>See Example JSON and instruction here.</0>"
            components={{
              0: (
                <InlineLink
                  data-element-id="plugins-editor-user-settings-docs-link"
                  href={links?.pluginsDocs || "/plugins-docs"}
                  target="_blank"
                  rel="noreferrer"
                />
              ),
            }}
          />
        </HelpText>
        <div>
          <TextLinkButton
            className="ms-auto flex items-end mb-2"
            data-element-id="plugins-editor-fill-example-settings-button"
            type="button"
            onClick={() => {
              if (
                !userSettingsJSON?.trim() ||
                window.confirm(
                  translate("This will replace your existing user settings. Are you sure?"),
                )
              ) {
                setUserSettingsJSON(JSON.stringify(EXAMPLE_USER_SETTINGS, null, 2));
              }
            }}
            disabled={loading || readOnly}
          >
            <Trans id="Fill example user settings" />
          </TextLinkButton>
          <StyledTextarea
            data-element-id="plugins-editor-user-settings-textarea"
            id="plugin-user-settings"
            disabled={loading || readOnly}
            placeholder={translate("Add your JSON here...")}
            autoComplete="off"
            rows={5}
            value={userSettingsJSON!}
            onChange={(event) => setUserSettingsJSON(event.target.value)}
          />
          <ParserOverridingErrorMessageView
            json={userSettingsJSON}
            parser={(json) => validateUserSettings(JSON.parse(json))}
          />
        </div>
      </IndentedFormSection>
    </PluginsEditorSectionItem>
  );
}
