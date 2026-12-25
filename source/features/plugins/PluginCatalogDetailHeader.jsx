import { Column } from "../../shared/ui/Column.jsx";
import { StoreHeaderRow } from "./ui/StoreHeaderRow.jsx";
import { Row } from "../../shared/ui/Row.jsx";
import { LinkButton } from "../../shared/ui/LinkButton.jsx";
import { Trans, useLingui } from "@lingui/react";
import { Text } from "../../shared/ui/Text.jsx";
import { PluginIcon } from "./PluginIcon.jsx";
import { Paragraph } from "../../shared/ui/Paragraph.jsx";
import { ThemedButton } from "../../shared/ui/ThemedButton.jsx";
import { SmallPlusIcon } from "../../shared/ui/icons/SmallPlusIcon.jsx";
import { PluginSettingsGrid } from "./PluginCatalogElements.jsx";
import { PluginOverview } from "./PluginOAuthCredentialsForm.jsx";
import { Stack } from "../../shared/ui/Stack.jsx";
import { PluginUserSettingsForm } from "./PluginUserSettingsForm.jsx";
import { PluginSettingTranslations } from "./PluginSettingTranslations.js";

export function PluginCatalogDetailHeader({
  headerLeading,
  openPluginDetail,
  plugin,
  onSelected,
  setSelectedUUIDs,
}) {
  const { i18n } = useLingui();
  return (
    <Column grow minHeightZero>
      <StoreHeaderRow pt={headerLeading ? "4" : undefined}>
        <Row gap="2" textSize="base">
          <LinkButton
            data-element-id="plugins-store-back-button"
            onClick={() => openPluginDetail(null)}
            variant="linkMuted"
          >
            <Trans id="ohUJJM" /* Plugins */ />
          </LinkButton>
          <Text tone="body">/</Text>
          <Row justify="start" gap="2">
            <PluginIcon plugin={plugin} size="small" />
            <Paragraph tone="strong" weight="semibold">
              {plugin.title}
            </Paragraph>
          </Row>
        </Row>
        <ThemedButton
          data-element-id="plugins-store-detail-install-button"
          onClick={() => {
            onSelected([plugin.uuid], {
              openSettings: true,
            });
            setSelectedUUIDs([]);
            openPluginDetail(null);
          }}
          type="submit"
          theme="slate"
        >
          <SmallPlusIcon />
          <Trans id="TKQ7K-" /* Install */ />
        </ThemedButton>
      </StoreHeaderRow>
      <PluginSettingsGrid
        columns={{
          base: 1,
          sm: 2,
        }}
      >
        <PluginOverview plugin={plugin} />
        <div>
          <Stack textSize="xl" weight="semibold">
            <Trans id="xWsR91" /* Plugin settings */ />
          </Stack>
          <PluginUserSettingsForm
            entries={{}}
            onSave={() => {}}
            userSettings={plugin.userSettings?.map((userSetting) =>
              PluginSettingTranslations({
                i18n,
                pluginID: plugin.id,
                setting: userSetting,
              }),
            )}
            readOnly={true}
            showInput={false}
          />
        </div>
      </PluginSettingsGrid>
    </Column>
  );
}
