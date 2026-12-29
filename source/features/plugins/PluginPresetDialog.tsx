import type { Plugin } from "../../shared/types";
import { ThemedButton } from "../../shared/ui/ThemedButton.tsx";
import { ConfirmationButton } from "../../shared/ui/ConfirmationButton.tsx";
import { LabeledCheckbox } from "../../shared/ui/LabeledCheckbox.tsx";
import { SearchInput } from "../../shared/ui/SearchInput.tsx";
import { StyledTextInput } from "../../shared/ui/StyledTextInput.tsx";
import { useEffect, useMemo, useState } from "react";
import { PluginIcon } from "./PluginIcon.tsx";
import { v4 as uuidv4 } from "uuid";
import { AppDialog } from "../../shared/ui/Dialog.tsx";
import { filterByTitleOrDescription } from "../../shared/utils/text.ts";
import { i18n } from "@lingui/core";
import { Trans } from "@lingui/react";
import { toast } from "react-hot-toast";
import { Text } from "../../shared/ui/Text.tsx";
import { Column } from "../../shared/ui/Column.tsx";
import { Row } from "../../shared/ui/Row.tsx";
import { SplitRow } from "../../shared/ui/SplitRow.tsx";
import { Box } from "../../shared/ui/Box.tsx";
import { Label } from "../../shared/ui/Label.tsx";
import { Paragraph } from "../../shared/ui/Paragraph.tsx";
import { Stack } from "../../shared/ui/Stack.tsx";
import type { StackProps } from "../../shared/ui/Stack.tsx";
import type { TextProps } from "../../shared/ui/Text.tsx";

function PresetDialogDescription(props: TextProps) {
  return <Paragraph mt="2" layout="center" scale="sm" tone="soft" {...props} />;
}

function PluginPresetPluginList(props: StackProps) {
  return (
    <Box
      line="slateGlass"
      rounded="xl"
      overflow="yAuto"
      bordered
      scrollbar
      className="max-h-[45vh] divide-y divide-slate-100 dark:divide-white/5"
      {...props}
    />
  );
}

function NoPluginsFoundSection(props: StackProps) {
  return <Stack textSize="sm" textAlign="center" tone="soft" py="6" {...props} />;
}

function PluginPresetPluginItem(props: StackProps) {
  return <Label layout="row" align="center" gap="3" px="3" py="2" cursor="pointer" {...props} />;
}

interface PluginPresetDialogProps {
  preset: any;
  onClose: () => void;
  allPlugins: Plugin[];
  onSave: (chosenPreset: { id: string; title: string; pluginUUIDs: string[] }) => void;
  onDelete: (previousPluginPresetID: string) => void;
}

export function PluginPresetDialog({
  preset,
  onClose,
  allPlugins,
  onSave,
  onDelete,
}: PluginPresetDialogProps) {
  const isOpen = preset !== null;
  const isNewPreset = !preset?.id;
  const [presetTitle, setPresetTitle] = useState("");
  const [pluginUUIDs, setPluginUUIDs] = useState<string[]>([]);
  const [searchValue, setSearchValue] = useState("");
  const [initialPluginUUIDs, setInitialPluginUUIDs] = useState<string[]>([]);
  useEffect(() => {
    if (preset) {
      setPresetTitle(preset.title);
      setPluginUUIDs(preset.pluginUUIDs);
      setInitialPluginUUIDs(preset.pluginUUIDs);
      setSearchValue("");
    }
  }, [preset]);
  const sortedPlugins = useMemo(() => {
    const matchingPlugins = filterByTitleOrDescription(allPlugins, searchValue);
    return [
      ...matchingPlugins.filter((plugin) => initialPluginUUIDs.includes(plugin.uuid)),
      ...matchingPlugins.filter((plugin) => !initialPluginUUIDs.includes(plugin.uuid)),
    ];
  }, [allPlugins, searchValue, initialPluginUUIDs]);
  const canSavePreset = presetTitle.trim().length > 0 && pluginUUIDs.length > 0;
  return (
    <AppDialog
      data-element-id="plugin-preset-dialog"
      open={isOpen}
      setOpen={onClose}
      size="lg"
      showCloseButton={false}
      title={
        isNewPreset
          ? i18n._({
              id: "08JbI8" /* New plugin preset */,
            })
          : i18n._({
              id: "M5JYR6" /* Edit plugin preset */,
            })
      }
    >
      <PresetDialogDescription>
        <Trans id="S6mBhI" /* Select plugins, skills, or MCPs for this preset. */ />
      </PresetDialogDescription>
      <Column
        as="form"
        data-element-id="plugin-preset-form"
        mt="4"
        gap="3"
        onSubmit={(event) => {
          event.preventDefault();
          if (canSavePreset) {
            onSave({
              id: preset!.id || "pp-" + uuidv4(),
              title: presetTitle.trim(),
              pluginUUIDs,
            });
            toast.success(
              i18n._({
                id: "kr-qXe" /* Preset "{0}" saved */,
                values: {
                  0: presetTitle.trim(),
                },
              }),
            );
            onClose();
          }
        }}
      >
        <StyledTextInput
          data-element-id="plugin-preset-name-input"
          autoFocus={true}
          value={presetTitle}
          onChange={(event) => setPresetTitle(event.target.value)}
          placeholder={i18n._({
            id: "ppWQhV" /* Preset name, e.g. Research */,
          })}
        />
        <SearchInput
          data-element-id="plugin-preset-search-input"
          type="search"
          autoComplete="off"
          value={searchValue}
          onChange={(event) => setSearchValue(event.target.value)}
          placeholder={i18n._({
            id: "2nEemi" /* Search plugins, skills, MCP... */,
          })}
        />
        <PluginPresetPluginList data-element-id="plugin-preset-plugin-list">
          {sortedPlugins.length === 0 ? (
            <NoPluginsFoundSection>
              <Trans id="uLNH6C" /* No plugins found */ />
            </NoPluginsFoundSection>
          ) : null}
          {sortedPlugins.map((plugin) => {
            const isChecked = pluginUUIDs.includes(plugin.uuid);
            return (
              <PluginPresetPluginItem
                data-element-id="plugin-preset-plugin-item"
                data-element-key={plugin.uuid}
                fill={isChecked ? "blue" : undefined}
                hoverFill={isChecked ? undefined : "mist"}
                key={plugin.uuid}
              >
                <LabeledCheckbox
                  data-element-id="plugin-preset-plugin-checkbox"
                  checked={isChecked}
                  onChange={() => {
                    const uuid = plugin.uuid;
                    setPluginUUIDs((previousItems) =>
                      previousItems.includes(uuid)
                        ? previousItems.filter((previousItem) => previousItem !== uuid)
                        : [...previousItems, uuid],
                    );
                  }}
                />
                <PluginIcon plugin={plugin} size="size6" />
                <Text truncate scale="sm" tone="strong">
                  {plugin.title}
                </Text>
              </PluginPresetPluginItem>
            );
          })}
        </PluginPresetPluginList>
        <SplitRow gap="2" pt="2">
          <Box tone="soft" textSize="sm">
            <Trans
              id="R_3nkY"
              /* {0} plugins selected */ values={{
                0: pluginUUIDs.length,
              }}
            />
          </Box>
          <Row gap="2">
            {isNewPreset ? null : (
              <ConfirmationButton
                data-element-id="plugin-preset-delete-button"
                tone="danger"
                rounded="xl"
                weight="semibold"
                scale="sm"
                padding="narrow"
                h="10"
                className="hover:bg-red-50 dark:hover:bg-red-500/10"
                defaultText={() => <Trans id="cnGeoo" /* Delete */ />}
                onConfirmed={() => {
                  onDelete(preset.id);
                  toast.success(
                    i18n._({
                      id: "ZYqZpv" /* Preset "{0}" deleted */,
                      values: {
                        0: preset.title,
                      },
                    }),
                  );
                  onClose();
                }}
              />
            )}
            <ThemedButton
              data-element-id="plugin-preset-cancel-button"
              theme="light-slate"
              onClick={onClose}
            >
              <Trans id="dEgA5A" /* Cancel */ />
            </ThemedButton>
            <ThemedButton
              data-element-id="plugin-preset-save-button"
              type="submit"
              disabled={!canSavePreset}
            >
              <Trans id="tfDRzk" /* Save */ />
            </ThemedButton>
          </Row>
        </SplitRow>
      </Column>
    </AppDialog>
  );
}
