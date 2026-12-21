import { ChatRuntimeContext_s } from "../chat/ChatRuntimeContext.jsx";
import { ServerHostConfigContext_H } from "../state/ServerHostConfigContext.jsx";
import * as React from "react";
import { providers, ProviderCatalog_R, ProviderCatalog_T, ProviderCatalog_N, ProviderCatalog_e } from "../ProviderCatalog.jsx";
import { LocalState_f } from "../LocalState.jsx";
import { decryptPayload } from "../ChatUtilities.jsx";
let useUserProfiles = LocalState_f("useUserProfiles"),
  useProviderSettings = LocalState_f("useProviderSettings");
const ProviderSettingsHook_f = () => {
  let [userProfiles, setUserProfiles] = useUserProfiles([]),
    [providerSettings, setProviderSettings] = useProviderSettings({}),
    c = ChatRuntimeContext_s(),
    p = ServerHostConfigContext_H(),
    decryptPassword = c.decryptPassword,
    h = React.useMemo(() => {
      let e = p.managed && !p.allowUserAPIKey,
        t = p.managed && p.allowUserAPIKey;
      return [...providers.map(t => ({
        ...t,
        settingDefinitions: e ? [] : t.settingDefinitions || [],
        system: true
      })), ...(e ? [] : t ? [ProviderCatalog_R] : []).map(e => ({
        ...e,
        system: true
      })), ProviderCatalog_T];
    }, [p]),
    y = React.useMemo(() => Object.fromEntries(h.map(e => [e.id, e])), [h]),
    m = React.useCallback(t => {
      let r = y[t]?.settingDefinitions || [],
        i = userProfiles?.find?.(e => e.isCurrent)?.providerSettings,
        a = i?.[t] || {};
      return i && r.every(e => !e.required || !!a[e.name]) ? a : {};
    }, [y, userProfiles]),
    v = React.useCallback(e => Object.keys(m(e)).length > 0, [m]),
    g = React.useCallback(e => {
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
            return decryptPayload(e, t);
          } catch (error) {
            return null;
          }
        })(t, decryptPassword)] : [e, t]));
      return ProviderCatalog_N({
        settingDefinitions: r,
        settingsValues: p
      });
    }, [providerSettings, y, decryptPassword, m]),
    _ = React.useCallback(e => y[e], [y]),
    b = React.useCallback((e, t = {}) => {
      let r = _(e);
      if (!r) return null;
      let i = g(e);
      return ProviderCatalog_e({
        providerInfo: r,
        settingValues: {
          ...i,
          ...t
        }
      });
    }, [_, g]),
    x = React.useCallback(e => {
      let t = y[e];
      if (!t) return false;
      let r = t.settingDefinitions || [],
        i = g(e);
      return r.every(e => !e.required || !!i[e.name]);
    }, [g, y]),
    T = React.useMemo(() => h.some(e => e.id !== ProviderCatalog_T.id && x(e.id)), [x, h]),
    S = React.useCallback(() => {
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
};
export { ProviderSettingsHook_f };
