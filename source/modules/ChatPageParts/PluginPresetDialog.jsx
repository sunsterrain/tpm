import { ThemedButton } from "../ui/ThemedButton.jsx";
import { ConfirmationButton } from "../ui/ConfirmationButton.jsx";
import { LabeledCheckbox } from "../ui/LabeledCheckbox.jsx";
import { SearchInput } from "../ui/SearchInput.jsx";
import { StyledTextInput } from "../ui/StyledTextInput.jsx";
import * as React from "react";
import "../ChatPage.jsx";
import { PluginIcon } from "../plugins/PluginIcon.jsx";
import { v4 as uuidv4 } from "uuid";
import { AppDialog } from "../Dialog.jsx";
import {
  filterByTitleOrDescription,
  joinClassNames,
} from "../ChatUtilities.jsx";
import { i18n } from "@lingui/core";
import { Trans } from "@lingui/react";
import { toast } from "react-hot-toast";
import { Text } from "../components/ui/Text.jsx";
import { Paragraph } from "../components/ui/Paragraph.jsx";
import { Stack } from "../components/ui/Stack.jsx";
import { Column } from "../components/ui/Column.jsx";
import { Row } from "../components/ui/Row.jsx";
import { SplitRow } from "../components/ui/SplitRow.jsx";
export function PluginPresetDialog({
  preset,
  onClose,
  allPlugins,
  onSave,
  onDelete,
}) {
  let isOpen = preset !== null,
    isMissing = !preset?.id,
    [value, setValue] = React.useState(""),
    [items, setItems] = React.useState([]),
    [value2, setValue2] = React.useState(""),
    [items2, setItems2] = React.useState([]);
  React.useEffect(() => {
    if (preset) {
      setValue(preset.title);
      setItems(preset.pluginUUIDs);
      setItems2(preset.pluginUUIDs);
      setValue2("");
    }
  }, [preset]);
  let items3 = React.useMemo(() => {
      let items4 = filterByTitleOrDescription(allPlugins, value2);
      return [
        ...items4.filter((item) => items2.includes(item.uuid)),
        ...items4.filter((item) => !items2.includes(item.uuid)),
      ];
    }, [allPlugins, value2, items2]),
    matches = value.trim().length > 0 && items.length > 0;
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
              id: "08JbI8",
            })
          : i18n._({
              id: "M5JYR6",
            })
      }
    >
      <Paragraph mt="2" layout="center" scale="sm" tone="soft">
        <Trans id="S6mBhI" />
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
              title: value.trim(),
              pluginUUIDs: items,
            });
            toast.success(
              i18n._({
                id: "kr-qXe",
                values: {
                  0: value.trim(),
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
          value={value}
          onChange={(event) => setValue(event.target.value)}
          placeholder={i18n._({
            id: "ppWQhV",
          })}
        />
        <SearchInput
          data-element-id="plugin-preset-search-input"
          type="search"
          autoComplete="off"
          value={value2}
          onChange={(event) => setValue2(event.target.value)}
          placeholder={i18n._({
            id: "2nEemi",
          })}
        />
        <div
          data-element-id="plugin-preset-plugin-list"
          className="max-h-[45vh] overflow-y-auto custom-scrollbar rounded-xl border border-slate-200 dark:border-white/10 divide-y divide-slate-100 dark:divide-white/5"
        >
          {items3.length === 0 ? (
            <Stack
              textSize="sm"
              textAlign="center"
              className="text-slate-500 dark:text-slate-400"
              py="6"
            >
              <Trans id="uLNH6C" />
            </Stack>
          ) : null}
          {items3.map((item) => {
            let isChecked = items.includes(item.uuid);
            return (
              <label
                data-element-id="plugin-preset-plugin-item"
                data-element-key={item.uuid}
                className={joinClassNames(
                  "flex items-center gap-3 px-3 py-2 cursor-pointer",
                  isChecked
                    ? "bg-blue-50 dark:bg-blue-500/10"
                    : "hover:bg-slate-50 dark:hover:bg-white/5",
                )}
                key={item.uuid}
              >
                <LabeledCheckbox
                  data-element-id="plugin-preset-plugin-checkbox"
                  checked={isChecked}
                  onChange={() => {
                    var uuid;
                    uuid = item.uuid;
                    return void setItems((previousItems) =>
                      previousItems.includes(uuid)
                        ? previousItems.filter(
                            (previousItem) => previousItem !== uuid,
                          )
                        : [...previousItems, uuid],
                    );
                  }}
                />
                <PluginIcon plugin={item} size="size6" />
                <Text truncate scale="sm" tone="strong">
                  {item.title}
                </Text>
              </label>
            );
          })}
        </div>
        <SplitRow gap="2" pt="2">
          <div className="text-sm text-slate-500 dark:text-slate-400">
            <Trans
              id="R_3nkY"
              values={{
                0: items.length,
              }}
            />
          </div>
          <Row gap="2">
            {isMissing ? null : (
              <ConfirmationButton
                data-element-id="plugin-preset-delete-button"
                className="h-10 px-3 rounded-xl text-sm font-semibold text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-500/10"
                defaultText={() => <Trans id="cnGeoo" />}
                onConfirmed={() => {
                  onDelete(preset.id);
                  toast.success(
                    i18n._({
                      id: "ZYqZpv",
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
              <Trans id="dEgA5A" />
            </ThemedButton>
            <ThemedButton
              data-element-id="plugin-preset-save-button"
              type="submit"
              disabled={!matches}
            >
              <Trans id="tfDRzk" />
            </ThemedButton>
          </Row>
        </SplitRow>
      </Column>
    </AppDialog>
  );
}
