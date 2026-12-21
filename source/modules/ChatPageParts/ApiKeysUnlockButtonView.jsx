import "../ChatPage.jsx";
import { UnlockIcon } from "../icons/ReactIconsLargeSolidPack.jsx";
import { ProviderSettingsHook } from "../providers/ProviderSettingsHook.jsx";
import { useChatRuntimeContext } from "../chat/ChatRuntimeContext.jsx";
import { Trans } from "@lingui/react";
import { Button } from "../components/ui/Button.jsx";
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
    <div className="bg-red-900 text-white p-2 text-xs font-medium flex items-center justify-center gap-2 border-white/20 border-t">
      <div className="text-start">
        <Trans id="HXdJo7" />
      </div>
      <Button
        data-element-id="api-keys-unlock-button"
        onClick={() => {
          setOpenDecrypt(true);
        }}
        variant="primary"
        rounded="md"
        weight="medium"
        layout="inlineRow"
        gap="2"
        focusRing
        transition="colors"
        scale="xs"
        padding="mini"
        cursor="default"
        className="flex-shrink-0"
      >
        <UnlockIcon className="w-4 h-4" />
        <span>
          <Trans id="tUYydg" />
        </span>
      </Button>
    </div>
  ) : null;
}
