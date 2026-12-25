import { ThemedButton } from "../ui/ThemedButton.jsx";
import { ConfirmationButton } from "../ui/ConfirmationButton.jsx";
import { LabeledCheckbox } from "../ui/LabeledCheckbox.jsx";
import { SearchInput } from "../ui/SearchInput.jsx";
import { StyledTextInput } from "../ui/StyledTextInput.jsx";
import { useEffect, useMemo, useState } from "react";
import "../ChatPage.jsx";
import { PluginIcon } from "../plugins/PluginIcon.jsx";
import { v4 as uuidv4 } from "uuid";
import { AppDialog } from "../Dialog.jsx";
import { filterByTitleOrDescription } from "../ChatUtilities.jsx";
import { i18n } from "@lingui/core";
import { Trans } from "@lingui/react";
import { toast } from "react-hot-toast";
import { Text } from "../components/ui/Text.jsx";
import { Paragraph } from "../components/ui/Paragraph.jsx";
import { Stack } from "../components/ui/Stack.jsx";
import { Column } from "../components/ui/Column.jsx";
import { Row } from "../components/ui/Row.jsx";
import { SplitRow } from "../components/ui/SplitRow.jsx";
import { Box } from "../components/ui/Box.jsx";
import { Label } from "../components/ui/Label.jsx";
export function PluginPresetDialog({
  preset,
  onClose,
  allPlugins,
  onSave,
  onDelete,
}) {
  const isOpen = preset !== null;
  const isMissing = !preset?.id;
  const [presetTitle, setPresetTitle] = useState("");
  const [pluginUUIDs, setPluginUUIDs] = useState([]);
  const [searchValue, setSearchValue] = useState("");
  const [pluginUUIDs2, setPluginUUIDs2] = useState([]);
  useEffect(() => {
    if (preset) {
      setPresetTitle(preset.title);
      setPluginUUIDs(preset.pluginUUIDs);
      setPluginUUIDs2(preset.pluginUUIDs);
      setSearchValue("");
    }
  }, [preset]);
  const sortedPlugins = useMemo(() => {
    const matchingPlugins = filterByTitleOrDescription(allPlugins, searchValue);
    return [
      ...matchingPlugins.filter((item) => pluginUUIDs2.includes(item.uuid)),
      ...matchingPlugins.filter((item) => !pluginUUIDs2.includes(item.uuid)),
    ];
  }, [allPlugins, searchValue, pluginUUIDs2]);
  const matches = presetTitle.trim().length > 0 && pluginUUIDs.length > 0;
  return (
    <AppDialog
      data-element-id="plugin-preset-dialog"
      open={isOpen}
      setOpen={onClose}
      wide={true}
      showCloseButton={false}
      title={
        isMissing
          ? i18n._({
              id: "08JbI8" /* New plugin preset */,
            })
          : i18n._({
              id: "M5JYR6" /* Edit plugin preset */,
            })
      }
    >
      <Paragraph mt="2" layout="center" scale="sm" tone="soft">
        <Trans
          id="S6mBhI" /* Select plugins, skills, or MCPs for this preset. */
        />
      </Paragraph>
      <Column
        as="form"
        data-element-id="plugin-preset-form"
        mt="4"
        gap="3"
        onSubmit={(event) => {
          event.preventDefault();
          if (matches) {
            onSave({
              id: preset.id || "pp-" + uuidv4(),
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
        <Box
          data-element-id="plugin-preset-plugin-list"
          line="slateGlass"
          rounded="xl"
          overflow="yAuto"
          bordered
          scrollbar
          className="max-h-[45vh] divide-y divide-slate-100 dark:divide-white/5"
        >
          {sortedPlugins.length === 0 ? (
            <Stack textSize="sm" textAlign="center" tone="soft" py="6">
              <Trans id="uLNH6C" /* No plugins found */ />
            </Stack>
          ) : null}
          {sortedPlugins.map((plugin) => {
            const isChecked = pluginUUIDs.includes(plugin.uuid);
            return (
              <Label
                data-element-id="plugin-preset-plugin-item"
                data-element-key={plugin.uuid}
                layout="row"
                align="center"
                gap="3"
                px="3"
                py="2"
                cursor="pointer"
                fill={isChecked ? "blue" : undefined}
                hoverFill={isChecked ? undefined : "mist"}
                key={plugin.uuid}
              >
                <LabeledCheckbox
                  data-element-id="plugin-preset-plugin-checkbox"
                  checked={isChecked}
                  onChange={() => {
                    let uuid;
                    uuid = plugin.uuid;
                    setPluginUUIDs((previousItems) =>
                      previousItems.includes(uuid)
                        ? previousItems.filter(
                            (previousItem) => previousItem !== uuid,
                          )
                        : [...previousItems, uuid],
                    );
                  }}
                />
                <PluginIcon plugin={plugin} size="size6" />
                <Text truncate scale="sm" tone="strong">
                  {plugin.title}
                </Text>
              </Label>
            );
          })}
        </Box>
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
            {isMissing ? null : (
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
              disabled={!matches}
            >
              <Trans id="tfDRzk" /* Save */ />
            </ThemedButton>
          </Row>
        </SplitRow>
      </Column>
    </AppDialog>
  );
}
