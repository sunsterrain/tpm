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
      title={isNewPreset ? i18n._("New plugin preset") : i18n._("Edit plugin preset")}
    >
      <p className="mt-2 text-center text-sm text-slate-500 dark:text-slate-400">
        <Trans id="Select plugins, skills, or MCPs for this preset." />
      </p>
      <form
        data-element-id="plugin-preset-form"
        className="flex flex-col mt-4 gap-3"
        onSubmit={(event) => {
          event.preventDefault();
          if (canSavePreset) {
            onSave({
              id: preset!.id || "pp-" + uuidv4(),
              title: presetTitle.trim(),
              pluginUUIDs,
            });
            toast.success(
              i18n._('Preset "{0}" saved', {
                0: presetTitle.trim(),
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
          placeholder={i18n._("Preset name, e.g. Research")}
        />
        <SearchInput
          data-element-id="plugin-preset-search-input"
          type="search"
          autoComplete="off"
          value={searchValue}
          onChange={(event) => setSearchValue(event.target.value)}
          placeholder={i18n._("Search plugins, skills, MCP...")}
        />
        <div
          className="border-slate-200 dark:border-white/10 rounded-xl overflow-y-auto border custom-scrollbar max-h-[45vh] divide-y divide-slate-100 dark:divide-white/5"
          data-element-id="plugin-preset-plugin-list"
        >
          {sortedPlugins.length === 0 ? (
            <div className="text-sm text-center text-slate-500 dark:text-slate-400 py-6">
              <Trans id="No plugins found" />
            </div>
          ) : null}
          {sortedPlugins.map((plugin) => {
            const isChecked = pluginUUIDs.includes(plugin.uuid);
            return (
              <label
                className={`flex items-center gap-3 px-3 py-2 cursor-pointer ${isChecked ? "bg-blue-50 dark:bg-blue-500/10" : ""} ${isChecked ? "" : "hover:bg-slate-50 dark:hover:bg-white/5"}`}
                data-element-id="plugin-preset-plugin-item"
                data-element-key={plugin.uuid}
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
                <span className="truncate text-sm text-slate-900 dark:text-white">
                  {plugin.title}
                </span>
              </label>
            );
          })}
        </div>
        <div className="flex justify-between items-center gap-2 pt-2">
          <div className="text-slate-500 dark:text-slate-400 text-sm">
            <Trans
              id="{0, plural, one {# plugin selected} other {# plugins selected}}"
              values={{
                0: pluginUUIDs.length,
              }}
            />
          </div>
          <div className="flex items-center gap-2">
            {isNewPreset ? null : (
              <ConfirmationButton
                data-element-id="plugin-preset-delete-button"
                className="text-red-600 dark:text-red-400 rounded-xl font-semibold text-sm px-3 h-10 hover:bg-red-50 dark:hover:bg-red-500/10"
                defaultText={() => <Trans id="Delete" />}
                onConfirmed={() => {
                  onDelete(preset.id);
                  toast.success(
                    i18n._('Preset "{0}" deleted', {
                      0: preset.title,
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
              <Trans id="Cancel" />
            </ThemedButton>
            <ThemedButton
              data-element-id="plugin-preset-save-button"
              type="submit"
              disabled={!canSavePreset}
            >
              <Trans id="Save" />
            </ThemedButton>
          </div>
        </div>
      </form>
    </AppDialog>
  );
}
