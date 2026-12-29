import type { I18n } from "@lingui/core";
import { imagePluginLabels } from "./imagePluginLabels.ts";
import { searchAndToolPluginLabels } from "./searchAndToolPluginLabels.ts";
import { serverPluginLabels } from "./serverPluginLabels.ts";

const pluginLabels: Record<string, any> = {
  ...imagePluginLabels,
  ...searchAndToolPluginLabels,
  ...serverPluginLabels,
};

const SETTING_TRANSLATIONS: Record<string, any> = {
  "toolbox_run_js/networkAccess": {
    label: {
      source: "Network access",
      message: {
        id: "d02jS3" /* Network access */,
      },
    },
    description: {
      source: "Allow Toolbox to make network requests. Disabled by default.",
      message: {
        id: "G1qnej" /* Allow Toolbox to make network requests. Disabled by default. */,
      },
    },
    valueLabels: {
      Disabled: {
        id: "E_QGRL" /* Disabled */,
      },
      Enabled: {
        id: "RxzN1M" /* Enabled */,
      },
    },
  },
};

const TRANSLATED_FIELDS = ["label", "description", "placeholder"];
export function PluginSettingTranslations({
  i18n,
  pluginID,
  setting,
}: {
  i18n: I18n;
  pluginID: string;
  setting: any;
}) {
  const settingKey = `${pluginID}/${setting?.name}`;
  const pluginLabel = pluginLabels[settingKey] || SETTING_TRANSLATIONS[settingKey];
  if (!pluginLabel) return setting;
  const result = {
    ...setting,
  };
  for (const item of TRANSLATED_FIELDS) {
    const pluginLabelEntry = pluginLabel[item];
    if (pluginLabelEntry && setting[item] === pluginLabelEntry.source) {
      result[item] = i18n._(pluginLabelEntry.message);
    }
  }
  if (pluginLabel.valueLabels) {
    result.valueLabels = Object.fromEntries(
      Object.entries<any>(pluginLabel.valueLabels).map(([key, valueLabel]) => [
        key,
        i18n._(valueLabel),
      ]),
    );
  }
  return result;
}
