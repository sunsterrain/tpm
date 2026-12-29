import { Column } from "../../shared/ui/Column.tsx";
import { StoreHeaderRow } from "./ui/StoreHeaderRow.tsx";
import { Row } from "../../shared/ui/Row.tsx";
import { LinkButton } from "../../shared/ui/LinkButton.tsx";
import { Trans, useLingui } from "@lingui/react";
import { Text } from "../../shared/ui/Text.tsx";
import { PluginIcon } from "./PluginIcon.tsx";
import { Paragraph } from "../../shared/ui/Paragraph.tsx";
import { ThemedButton } from "../../shared/ui/ThemedButton.tsx";
import { SmallPlusIcon } from "../../shared/ui/icons/SmallPlusIcon.tsx";
import { PluginSettingsGrid } from "./PluginCatalogElements.tsx";
import { PluginOverview } from "./PluginOAuthCredentialsForm.tsx";
import { Stack } from "../../shared/ui/Stack.tsx";
import { PluginUserSettingsForm } from "./PluginUserSettingsForm.tsx";
import { PluginSettingTranslations } from "./PluginSettingTranslations.ts";
import type { Plugin } from "../../shared/types";
import type { Dispatch, SetStateAction } from "react";

interface PluginCatalogDetailHeaderProps {
  headerLeading: boolean | undefined;
  openPluginDetail: (plugin: Plugin | null) => void;
  plugin: any;
  onSelected: (pluginUUIDs: string[], value: { openSettings: boolean }) => void;
  setSelectedUUIDs: Dispatch<SetStateAction<string[]>>;
}

export function PluginCatalogDetailHeader({
  headerLeading,
  openPluginDetail,
  plugin,
  onSelected,
  setSelectedUUIDs,
}: PluginCatalogDetailHeaderProps) {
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
            userSettings={plugin.userSettings?.map((userSetting: any) =>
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
