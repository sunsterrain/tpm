import "../ChatPage.jsx";
import { UnlockIcon } from "../icons/ReactIconsLargeSolidPack.jsx";
import { ProviderSettingsHook } from "../providers/ProviderSettingsHook.jsx";
import { useChatRuntimeContext } from "../chat/ChatRuntimeContext.jsx";
import { Trans } from "@lingui/react";
import { Stack } from "../components/ui/Stack.jsx";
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
                  (settingDefinition) => settingDefinition.type === "password",
                )
                .map((item) => providerSettingsByID[item.name])
            : [];
        })
        .filter(
          (item) => typeof item == "string" && item.startsWith("encrypted-"),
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
    </Stack>
  ) : null;
}
