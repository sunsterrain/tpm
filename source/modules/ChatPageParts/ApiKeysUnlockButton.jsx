import "../ChatPage.jsx";
import { UnlockIcon } from "../icons/ReactIconsLargeSolidPack.jsx";
import { useProviders } from "../providers/ProviderSettingsHook.jsx";
import { useChatRuntimeContext } from "../chat/ChatRuntimeContext.jsx";
import { Trans } from "@lingui/react";
import { Stack } from "../components/ui/Stack.jsx";
import { CenteredRow } from "../components/ui/CenteredRow.jsx";
import { ActionButton } from "../components/ui/ActionButton.jsx";
export function ApiKeysUnlockButton({ setOpenDecrypt }) {
  const decryptPassword = useChatRuntimeContext().decryptPassword;
  const { providers, getProviderSettingsByID } = useProviders();
  if (
    (decryptPassword && decryptPassword.length
      ? 0
      : providers
          .flatMap((provider) => {
            const settingDefinitions = provider.settingDefinitions || [];
            if (!settingDefinitions.length) return [];
            const providerSettingsByID = getProviderSettingsByID(provider.id);
            return providerSettingsByID
              ? settingDefinitions
                  .filter(
                    (settingDefinition) =>
                      settingDefinition.type === "password",
                  )
                  .map(
                    (settingDefinition) =>
                      providerSettingsByID[settingDefinition.name],
                  )
              : [];
          })
          .filter(
            (item) => typeof item == "string" && item.startsWith("encrypted-"),
          ).length) > 0
  ) {
    return (
      <CenteredRow
        tone="white"
        className="bg-red-900"
        padding="2"
        textSize="xs"
        weight="medium"
        gap="2"
        extraClassName="border-white/20"
        borderTop
      >
        <Stack textAlign="start">
          <Trans id="HXdJo7" /* API keys are locked */ />
        </Stack>
        <ActionButton
          data-element-id="api-keys-unlock-button"
          onClick={() => {
            setOpenDecrypt(true);
          }}
          gap="2"
          transition="colors"
          scale="xs"
          padding="mini"
          cursor="default"
          className="flex-shrink-0"
        >
          <UnlockIcon className="w-4 h-4" />
          <span>
            <Trans id="tUYydg" /* Unlock Now */ />
          </span>
        </ActionButton>
      </CenteredRow>
    );
  }
  return null;
}
