import type { Translate } from "../../../../shared/types";
import { PluginsEditorSectionItem } from "../PluginsEditorSectionItem.tsx";
import { SettingsSectionSummary } from "../../ui/SettingsSectionSummary.tsx";
import { Trans } from "@lingui/react";
import { tryParseJson } from "../../../../shared/utils/data.ts";
import { IndentedFormSection } from "../../ui/IndentedFormSection.tsx";
import { MutedText } from "../../../../shared/ui/MutedText.tsx";
import { InlineLink } from "../../../../shared/ui/InlineLink.tsx";
import { PluginsEditorFillExampleSettingsTextLink } from "../PluginsEditorModeTabElements.tsx";
import { EXAMPLE_USER_SETTINGS, validateUserSettings } from "../../pluginDefinitions.ts";
import { StyledTextarea } from "../../../../shared/ui/StyledTextarea.tsx";
import { ParserOverridingErrorMessageView } from "../../ParserOverridingErrorMessageView.tsx";
import type { Dispatch, SetStateAction } from "react";

interface PluginUserSettingsSectionProps {
  userSettingsJSON: string | null;
  _: Translate;
  links: any;
  setUserSettingsJSON: Dispatch<SetStateAction<string | null>>;
  loading: boolean;
  readOnly: boolean | undefined;
}

/** Settings each user fills in, written as JSON. */
export function PluginUserSettingsSection({
  userSettingsJSON,
  _,
  links,
  setUserSettingsJSON,
  loading,
  readOnly,
}: PluginUserSettingsSectionProps) {
  return (
    <PluginsEditorSectionItem data-element-key="user-settings">
      <SettingsSectionSummary title={<Trans id="lcDO4m" /* User settings */ />}>
        {tryParseJson(userSettingsJSON)?.length ? (
          <Trans
            id="OgxyfT"
            /* {0} settings */ values={{
              0: tryParseJson(userSettingsJSON).length,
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
            id="ikLQLQ"
            /* User-specific settings that will be passed to the plugin when it is called. Must be a vali... */ components={{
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
        </MutedText>
        <div>
          <PluginsEditorFillExampleSettingsTextLink
            data-element-id="plugins-editor-fill-example-settings-button"
            type="button"
            onClick={() => {
              if (
                !userSettingsJSON?.trim() ||
                window.confirm(
                  _({
                    id: "QhTPx2" /* This will replace your existing user settings. Are you sure? */,
                  }),
                )
              ) {
                setUserSettingsJSON(JSON.stringify(EXAMPLE_USER_SETTINGS, null, 2));
              }
            }}
            disabled={loading || readOnly}
          >
            <Trans id="GSpCHF" /* Fill example user settings */ />
          </PluginsEditorFillExampleSettingsTextLink>
          <StyledTextarea
            data-element-id="plugins-editor-user-settings-textarea"
            id="plugin-user-settings"
            disabled={loading || readOnly}
            placeholder={_({
              id: "Yj2_Tk" /* Add your JSON here... */,
            })}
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
