import type { Translate } from "../../../../shared/types";
import { PluginsEditorSectionItem } from "../PluginsEditorSectionItem.tsx";
import { PluginsEditorSectionToggleButton } from "../PluginsEditorSectionToggleButton.tsx";
import { SectionChevron } from "../../ui/SectionChevron.tsx";
import { Trans } from "@lingui/react";
import { IndentedFormSection } from "../../ui/IndentedFormSection.tsx";
import { Stack } from "../../../../shared/ui/Stack.tsx";
import { WrappingRow } from "../../../../shared/ui/WrappingRow.tsx";
import { FormLabel } from "../../../../shared/ui/FormLabel.tsx";
import { MutedText } from "../../../../shared/ui/MutedText.tsx";
import { StyledTextInput } from "../../../../shared/ui/StyledTextInput.tsx";
import { Row } from "../../../../shared/ui/Row.tsx";
import { LargeAvatarTile } from "../../../../shared/ui/layout/LargeAvatarTile.tsx";
import { CoverImage } from "../../../../shared/ui/common/CoverImage.tsx";
import { PluginIcon } from "../../PluginIcon.tsx";
import { Column } from "../../../../shared/ui/Column.tsx";
import { ImageUploader } from "../../../attachments/ImageUploader.tsx";
import { StyledTextarea } from "../../../../shared/ui/StyledTextarea.tsx";
import type { Dispatch, SetStateAction } from "react";

interface PluginDetailsSectionProps {
  loading: boolean;
  readOnly: boolean | undefined;
  _: Translate;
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
  _,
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
          <Trans id="vDh3Tu" /* Plugin name & description */ />
        </span>
      </PluginsEditorSectionToggleButton>
      <IndentedFormSection>
        <Stack space="2">
          <WrappingRow align="baseline" gapX="2">
            <FormLabel htmlFor="plugin-name">
              <Trans id="OQiR6L" /* Plugin name */ />
              {" *"}
            </FormLabel>
            <MutedText as="span">
              (<Trans id="Cq1WP6" /* 4 words or less recommended */ />)
            </MutedText>
          </WrappingRow>
          <StyledTextInput
            data-element-id="plugins-editor-name-input"
            id="plugin-name"
            disabled={loading || readOnly}
            placeholder={_({
              id: "LnnVIT" /* Web Search */,
            })}
            autoComplete="off"
            value={pluginTitle}
            onChange={(event) => setPluginTitle(event.target.value)}
          />
        </Stack>
        <Row align="start" gap="4">
          <LargeAvatarTile>
            {iconURL ? (
              <CoverImage
                src={iconURL}
                alt={_({
                  id: "yWuxBW" /* Plugin Icon */,
                })}
              />
            ) : (
              <PluginIcon size="medium" />
            )}
          </LargeAvatarTile>
          <Stack minZero grow space="2">
            <WrappingRow align="baseline" gapX="2">
              <FormLabel htmlFor="plugin-icon-url">
                <Trans id="bd1Kuw" /* Icon URL */ />
              </FormLabel>
              <MutedText as="span">
                <Trans id="aBx50I" /* (128x128 recommended) */ />
              </MutedText>
            </WrappingRow>
            <Column responsiveRow alignSm="center" gap="2">
              <StyledTextInput
                data-element-id="plugins-editor-icon-url-input"
                id="plugin-icon-url"
                disabled={loading || readOnly}
                placeholder={_({
                  id: "0X8rUE" /* https://... */,
                })}
                autoComplete="off"
                value={iconURL}
                onChange={(event) => setIconURL(event.target.value)}
              />
              <ImageUploader onUploaded={setIconURL} disabled={loading || readOnly} />
            </Column>
          </Stack>
        </Row>
        <Stack space="2">
          <div>
            <WrappingRow align="baseline" gapX="2">
              <FormLabel htmlFor="plugin-overview">
                <Trans id="6_dCYd" /* Overview */ />
              </FormLabel>
              <MutedText as="span">
                <Trans id="qz2cv8" /* (Markdown supported) */ />
              </MutedText>
            </WrappingRow>
            <Stack mt="1" tone="body" textSize="sm">
              <Trans
                id="i5udnt" /* Describe to the users what your plugin does and how to use it with examples. */
              />
            </Stack>
          </div>
          <StyledTextarea
            data-element-id="plugins-editor-overview-textarea"
            id="plugin-overview"
            disabled={loading || readOnly}
            placeholder={_({
              id: "F1uW_d" /* This plugin allows you to search the web... */,
            })}
            autoComplete="off"
            value={overviewMarkdown}
            onChange={(event) => setDraftOverview(event.target.value)}
            rows={5}
          />
        </Stack>
      </IndentedFormSection>
    </PluginsEditorSectionItem>
  );
}
