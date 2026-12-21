import "../ChatPage.jsx";
import { UnlockIcon } from "../icons/ReactIconsLargeSolidPack.jsx";
import { ProviderSettingsHook } from "../providers/ProviderSettingsHook.jsx";
import { useChatRuntimeContext } from "../chat/ChatRuntimeContext.jsx";
import { Trans } from "@lingui/react";
export function ApiKeysUnlockButtonView({ setOpenDecrypt }) {
  let decryptPassword = useChatRuntimeContext().decryptPassword,
    { providers, getProviderSettingsByID } = ProviderSettingsHook();
  return (decryptPassword && decryptPassword.length
    ? 0
    : providers
        .flatMap((e) => {
          let t = e.settingDefinitions || [];
          if (!t.length) return [];
          let s = getProviderSettingsByID(e.id);
          return s
            ? t.filter((e) => "password" === e.type).map((e) => s[e.name])
            : [];
        })
        .filter((e) => "string" == typeof e && e.startsWith("encrypted-"))
        .length) > 0 ? (
    <div className="bg-red-900 text-white p-2 text-xs font-medium flex items-center justify-center gap-2 border-white/20 border-t">
      <div className="text-start">
        <Trans id="HXdJo7" />
      </div>
      <button
        data-element-id="api-keys-unlock-button"
        onClick={() => {
          setOpenDecrypt(true);
        }}
        className="flex-shrink-0 cursor-default inline-flex items-center px-2 py-1 border border-transparent text-xs font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:bg-gray-400 gap-2 transition-colors"
      >
        <UnlockIcon className="w-4 h-4" />
        <span>
          <Trans id="tUYydg" />
        </span>
      </button>
    </div>
  ) : null;
}
