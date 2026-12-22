import "../ChatPage.jsx";
import { UnlockIcon } from "../icons/ReactIconsLargeSolidPack.jsx";
import { ProviderSettingsHook } from "../providers/ProviderSettingsHook.jsx";
import { useChatRuntimeContext } from "../chat/ChatRuntimeContext.jsx";
import { Trans } from "@lingui/react";
import { Stack } from "../components/ui/Stack.jsx";
export function ApiKeysUnlockButtonView({ setOpenDecrypt }) {
  let decryptPassword = useChatRuntimeContext().decryptPassword,
    { providers, getProviderSettingsByID } = ProviderSettingsHook();
  return (decryptPassword && decryptPassword.length
    ? 0
    : providers
        .flatMap((provider) => {
          let settingDefinitions = provider.settingDefinitions || [];
          if (!settingDefinitions.length) return [];
          let providerSettingsByID = getProviderSettingsByID(provider.id);
          return providerSettingsByID
            ? settingDefinitions
                .filter(
                  (settingDefinition) => "password" === settingDefinition.type,
                )
                .map((item) => providerSettingsByID[item.name])
            : [];
        })
        .filter(
          (item) => "string" == typeof item && item.startsWith("encrypted-"),
        ).length) > 0 ? (
    <Stack
      className="bg-red-900 text-white"
      padding="2"
      textSize="xs"
      weight="medium"
      layout="row"
      align="center"
      justify="center"
      gap="2"
      extraClassName="border-white/20"
      borderTop
    >
      <Stack textAlign="start">
        <Trans id="HXdJo7" />
      </Stack>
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
    </Stack>
  ) : null;
}
