import { ChatRuntimeContextApi as ChatRuntimeContextApiImport } from "../chat/ChatRuntimeContext.jsx";
import { ServerHostConfigContextApi as ServerHostConfigContextApiImport } from "../state/ServerHostConfigContext.jsx";
import * as ReactPackage from "react";
const ReactImport = ReactPackage;
import { ProviderCatalogApi as ProviderCatalogApiImport } from "../ProviderCatalog.jsx";
import { LocalStateApi as LocalStateApiImport } from "../LocalState.jsx";
import { ChatUtilitiesApi as ChatUtilitiesApiImport } from "../ChatUtilities.jsx";
let ProviderSettingsHookApi;
var ChatRuntimeContextApi = ChatRuntimeContextApiImport,
  ServerHostConfigContextApi = ServerHostConfigContextApiImport,
  React = ReactImport,
  ProviderCatalogApi = ProviderCatalogApiImport,
  LocalStateApi = LocalStateApiImport,
  ChatUtilitiesApi = ChatUtilitiesApiImport;
let useUserProfiles = (0, LocalStateApi.f)("useUserProfiles"),
  useProviderSettings = (0, LocalStateApi.f)("useProviderSettings");
ProviderSettingsHookApi = {
  f: () => {
    let [userProfiles, setUserProfiles] = useUserProfiles([]),
      [providerSettings, setProviderSettings] = useProviderSettings({}),
      c = (0, ChatRuntimeContextApi.s)(),
      p = (0, ServerHostConfigContextApi.H)(),
      decryptPassword = c.decryptPassword,
      h = (0, React.useMemo)(() => {
        let e = p.managed && !p.allowUserAPIKey,
          t = p.managed && p.allowUserAPIKey;
        return [...ProviderCatalogApi.f.map(t => ({
          ...t,
          settingDefinitions: e ? [] : t.settingDefinitions || [],
          system: true
        })), ...(e ? [] : t ? [ProviderCatalogApi.R] : []).map(e => ({
          ...e,
          system: true
        })), ProviderCatalogApi.T];
      }, [p]),
      y = (0, React.useMemo)(() => Object.fromEntries(h.map(e => [e.id, e])), [h]),
      m = (0, React.useCallback)(t => {
        let r = y[t]?.settingDefinitions || [],
          i = userProfiles?.find?.(e => e.isCurrent)?.providerSettings,
          a = i?.[t] || {};
        return i && r.every(e => !e.required || !!a[e.name]) ? a : {};
      }, [y, userProfiles]),
      v = (0, React.useCallback)(e => Object.keys(m(e)).length > 0, [m]),
      g = (0, React.useCallback)(e => {
        let t = y[e],
          r = t?.settingDefinitions || [],
          i = providerSettings[e] || {},
          n = m(e),
          o = Object.keys(n).length > 0,
          l = r.some(e => "useTypingMindProxy" === e.name && true !== e.defaultValue),
          {
            useTypingMindProxy,
            ...c
          } = i,
          p = Object.fromEntries(Object.entries({
            ...(o && l ? c : i),
            ...n
          }).map(([e, t]) => t && "string" == typeof t && r.some(t => t.name === e && "password" === t.type) ? [e, ((e, t) => {
            if (!e.startsWith("encrypted-") || !t) return e;
            try {
              return (0, ChatUtilitiesApi.fB)(e, t);
            } catch (error) {
              return null;
            }
          })(t, decryptPassword)] : [e, t]));
        return (0, ProviderCatalogApi.N)({
          settingDefinitions: r,
          settingsValues: p
        });
      }, [providerSettings, y, decryptPassword, m]),
      _ = (0, React.useCallback)(e => y[e], [y]),
      b = (0, React.useCallback)((e, t = {}) => {
        let r = _(e);
        if (!r) return null;
        let i = g(e);
        return (0, ProviderCatalogApi.e)({
          providerInfo: r,
          settingValues: {
            ...i,
            ...t
          }
        });
      }, [_, g]),
      x = (0, React.useCallback)(e => {
        let t = y[e];
        if (!t) return false;
        let r = t.settingDefinitions || [],
          i = g(e);
        return r.every(e => !e.required || !!i[e.name]);
      }, [g, y]),
      T = (0, React.useMemo)(() => h.some(e => e.id !== ProviderCatalogApi.T.id && x(e.id)), [x, h]),
      S = (0, React.useCallback)(() => {
        setProviderSettings((e = {}) => {
          let t = {
            ...e
          };
          return h.forEach(r => {
            let i = {
                ...(e[r.id] || {})
              },
              a = (r.settingDefinitions || []).filter(e => "password" === e.type).map(e => e.name);
            a.length && (a.forEach(e => {
              i[e] = "";
            }), t[r.id] = i);
          }), t;
        }), setUserProfiles(e => e.map(e => ({
          ...e,
          providerSettings: null
        })));
      }, [h, setProviderSettings, setUserProfiles]);
    return {
      providers: h,
      getProviderInfoByID: _,
      getProviderSettingsByID: g,
      checkProviderConfigured: x,
      hasValidActiveProvider: T,
      resetPasswordSettings: S,
      getProviderWithSettingsByID: b,
      isProviderOverriddenByProfile: v
    };
  }
};
export { ProviderSettingsHookApi };
