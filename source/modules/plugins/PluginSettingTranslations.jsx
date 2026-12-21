import { createPluginLabels } from "./PluginSettingTranslationsParts/pluginLabels.jsx";
let pluginLabels = createPluginLabels();
let options = {
  "toolbox_run_js/networkAccess": {
    label: {
      source: "Network access",
      message: {
        id: "d02jS3",
      },
    },
    description: {
      source: "Allow Toolbox to make network requests. Disabled by default.",
      message: {
        id: "G1qnej",
      },
    },
    valueLabels: {
      Disabled: {
        id: "E_QGRL",
      },
      Enabled: {
        id: "RxzN1M",
      },
    },
  },
};
let items = ["label", "description", "placeholder"];
function PluginSettingTranslations({ i18n, pluginID, setting }) {
  let text = `${pluginID}/${setting?.name}`,
    pluginLabel = pluginLabels[text] || options[text];
  if (!pluginLabel) return setting;
  let result = {
    ...setting,
  };
  for (let item of items) {
    let pluginLabelEntry = pluginLabel[item];
    pluginLabelEntry &&
      setting[item] === pluginLabelEntry.source &&
      (result[item] = i18n._(pluginLabelEntry.message));
  }
  pluginLabel.valueLabels &&
    (result.valueLabels = Object.fromEntries(
      Object.entries(pluginLabel.valueLabels).map(([value, value2]) => [
        value,
        i18n._(value2),
      ]),
    ));
  return result;
}
export { PluginSettingTranslations };
