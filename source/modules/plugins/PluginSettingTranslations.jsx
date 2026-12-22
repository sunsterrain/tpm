import { createPluginLabels } from "./PluginSettingTranslationsParts/pluginLabels.jsx";
const pluginLabels = createPluginLabels();
const options = {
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
const items = ["label", "description", "placeholder"];
function PluginSettingTranslations({ i18n, pluginID, setting }) {
  const text = `${pluginID}/${setting?.name}`;
  const pluginLabel = pluginLabels[text] || options[text];
  if (!pluginLabel) return setting;
  const result = {
    ...setting,
  };
  for (const item of items) {
    const pluginLabelEntry = pluginLabel[item];
    if (pluginLabelEntry && setting[item] === pluginLabelEntry.source) {
      result[item] = i18n._(pluginLabelEntry.message);
    }
  }
  if (pluginLabel.valueLabels) {
    result.valueLabels = Object.fromEntries(
      Object.entries(pluginLabel.valueLabels).map(([key, valueLabel]) => [
        key,
        i18n._(valueLabel),
      ]),
    );
  }
  return result;
}
export { PluginSettingTranslations };
