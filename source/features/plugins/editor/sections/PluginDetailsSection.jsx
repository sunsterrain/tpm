import { PluginsEditorSectionItem } from "../PluginsEditorSectionItem.jsx";
import { PluginsEditorSectionToggleButton } from "../PluginsEditorSectionToggleButton.jsx";
import { SectionChevron } from "../../ui/SectionChevron.jsx";
import { Trans } from "@lingui/react";
import { IndentedFormSection } from "../../ui/IndentedFormSection.jsx";
import { Stack } from "../../../../shared/ui/Stack.jsx";
import { WrappingRow } from "../../../../shared/ui/WrappingRow.jsx";
import { FormLabel } from "../../../../shared/ui/FormLabel.jsx";
import { MutedText } from "../../../../shared/ui/MutedText.jsx";
import { StyledTextInput } from "../../../../shared/ui/StyledTextInput.jsx";
import { Row } from "../../../../shared/ui/Row.jsx";
import { LargeAvatarTile } from "../../../../shared/ui/layout/LargeAvatarTile.jsx";
import { CoverImage } from "../../../../shared/ui/common/CoverImage.jsx";
import { PluginIcon } from "../../PluginIcon.jsx";
import { Column } from "../../../../shared/ui/Column.jsx";
import { ImageUploader } from "../../../attachments/ImageUploader.jsx";
import { joinClassNames } from "../../../../shared/utils/joinClassNames.js";
import { MUTED_TEXT_CLASS } from "../../../../shared/ui/AccountFormStyles.js";
import { StyledTextarea } from "../../../../shared/ui/StyledTextarea.jsx";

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
  setOverviewMarkdown,
}) {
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
            <Stack mt="1" className={joinClassNames(MUTED_TEXT_CLASS)}>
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
            onChange={(event) => setOverviewMarkdown(event.target.value)}
            rows={5}
          />
        </Stack>
      </IndentedFormSection>
    </PluginsEditorSectionItem>
  );
}
