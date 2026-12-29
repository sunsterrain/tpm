import type { Translate } from "../../../../shared/types";
import { PluginsEditorSectionItem } from "../PluginsEditorSectionItem.tsx";
import { PluginsEditorSectionToggleButton } from "../PluginsEditorSectionToggleButton.tsx";
import { SectionChevron } from "../../ui/SectionChevron.tsx";
import { Trans } from "@lingui/react";
import { IndentedFormSection } from "../../ui/IndentedFormSection.tsx";

import { FormLabel } from "../../../../shared/ui/FormLabel.tsx";

import { StyledTextInput } from "../../../../shared/ui/StyledTextInput.tsx";

import { LargeAvatarTile } from "../../../../shared/ui/layout/LargeAvatarTile.tsx";
import { CoverImage } from "../../../../shared/ui/common/CoverImage.tsx";
import { PluginIcon } from "../../PluginIcon.tsx";

import { ImageUploader } from "../../../attachments/ImageUploader.tsx";
import { StyledTextarea } from "../../../../shared/ui/StyledTextarea.tsx";
import type { Dispatch, SetStateAction } from "react";

interface PluginDetailsSectionProps {
  loading: boolean;
  readOnly: boolean | undefined;
  translate: Translate;
  pluginTitle: string;
  setPluginTitle: Dispatch<SetStateAction<string>>;
  iconURL: string | undefined;
  setIconURL: Dispatch<SetStateAction<string | undefined>>;
  overviewMarkdown: string | undefined;
  setDraftOverview: Dispatch<SetStateAction<string | undefined>>;
}

/** Name, icon and overview of the plugin. */
export function PluginDetailsSection({
  loading,
  readOnly,
  translate,
  pluginTitle,
  setPluginTitle,
  iconURL,
  setIconURL,
  overviewMarkdown,
  setDraftOverview,
}: PluginDetailsSectionProps) {
  return (
    <PluginsEditorSectionItem data-element-key="name-description" open={true}>
      <PluginsEditorSectionToggleButton>
        <SectionChevron />
        <span>
          <Trans id={"Plugin name & description"} />
        </span>
      </PluginsEditorSectionToggleButton>
      <IndentedFormSection>
        <div className="space-y-2">
          <div className="flex flex-wrap items-baseline gap-x-2">
            <FormLabel htmlFor="plugin-name">
              <Trans id="Plugin name" />
              {" *"}
            </FormLabel>
            <span className="text-sm text-slate-600 dark:text-slate-400">
              (<Trans id="4 words or less recommended" />)
            </span>
          </div>
          <StyledTextInput
            data-element-id="plugins-editor-name-input"
            id="plugin-name"
            disabled={loading || readOnly}
            placeholder={translate("Web Search")}
            autoComplete="off"
            value={pluginTitle}
            onChange={(event) => setPluginTitle(event.target.value)}
          />
        </div>
        <div className="flex items-start gap-4">
          <LargeAvatarTile>
            {iconURL ? (
              <CoverImage src={iconURL} alt={translate("Plugin Icon")} />
            ) : (
              <PluginIcon size="medium" />
            )}
          </LargeAvatarTile>
          <div className="min-w-0 flex-1 space-y-2">
            <div className="flex flex-wrap items-baseline gap-x-2">
              <FormLabel htmlFor="plugin-icon-url">
                <Trans id="Icon URL" />
              </FormLabel>
              <span className="text-sm text-slate-600 dark:text-slate-400">
                <Trans id="(128x128 recommended)" />
              </span>
            </div>
            <div className="flex flex-col sm:flex-row sm:items-center gap-2">
              <StyledTextInput
                data-element-id="plugins-editor-icon-url-input"
                id="plugin-icon-url"
                disabled={loading || readOnly}
                placeholder={translate("https://...")}
                autoComplete="off"
                value={iconURL}
                onChange={(event) => setIconURL(event.target.value)}
              />
              <ImageUploader onUploaded={setIconURL} disabled={loading || readOnly} />
            </div>
          </div>
        </div>
        <div className="space-y-2">
          <div>
            <div className="flex flex-wrap items-baseline gap-x-2">
              <FormLabel htmlFor="plugin-overview">
                <Trans id="Overview" />
              </FormLabel>
              <span className="text-sm text-slate-600 dark:text-slate-400">
                <Trans id="(Markdown supported)" />
              </span>
            </div>
            <div className="mt-1 text-slate-600 dark:text-slate-400 text-sm">
              <Trans id="Describe to the users what your plugin does and how to use it with examples." />
            </div>
          </div>
          <StyledTextarea
            data-element-id="plugins-editor-overview-textarea"
            id="plugin-overview"
            disabled={loading || readOnly}
            placeholder={translate("This plugin allows you to search the web...")}
            autoComplete="off"
            value={overviewMarkdown}
            onChange={(event) => setDraftOverview(event.target.value)}
            rows={5}
          />
        </div>
      </IndentedFormSection>
    </PluginsEditorSectionItem>
  );
}
