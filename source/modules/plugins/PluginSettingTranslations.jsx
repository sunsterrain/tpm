let PluginSettingTranslationsApi;
import { createPluginLabels } from "./PluginSettingTranslationsParts/pluginLabels.jsx";
let pluginLabels = createPluginLabels();
let s = {
  "toolbox_run_js/networkAccess": {
    label: {
      source: "Network access",
      message: {
        id: "d02jS3"
      }
    },
    description: {
      source: "Allow Toolbox to make network requests. Disabled by default.",
      message: {
        id: "G1qnej"
      }
    },
    valueLabels: {
      Disabled: {
        id: "E_QGRL"
      },
      Enabled: {
        id: "RxzN1M"
      }
    }
  }
};
let a = ["label", "description", "placeholder"];
PluginSettingTranslationsApi = {
  f: function ({
    i18n,
    pluginID,
    setting
  }) {
    let i = `${pluginID}/${setting?.name}`,
      l = pluginLabels[i] || s[i];
    if (!l) return setting;
    let o = {
      ...setting
    };
    for (let t of a) {
      let s = l[t];
      s && setting[t] === s.source && (o[t] = i18n._(s.message));
    }
    return l.valueLabels && (o.valueLabels = Object.fromEntries(Object.entries(l.valueLabels).map(([t, s]) => [t, i18n._(s)]))), o;
  }
};
export { PluginSettingTranslationsApi };
