import "../ChatPage.jsx";
import { UnlockIcon } from "../icons/ReactIconsLargeSolidPack.jsx";
import { useProviders } from "../providers/ProviderSettingsHook.jsx";
import { useChatRuntimeContext } from "../chat/ChatRuntimeContext.jsx";
import { Trans } from "@lingui/react";
import { Stack } from "../components/ui/Stack.jsx";

import { MiniActionButton } from "../components/buttons/MiniActionButton.jsx";
import { ApiKeysAreLockedRow } from "./ApiKeysUnlockButtonElements.jsx";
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
      <ApiKeysAreLockedRow>
        <Stack textAlign="start">
          <Trans id="HXdJo7" /* API keys are locked */ />
        </Stack>
        <MiniActionButton
          data-element-id="api-keys-unlock-button"
          onClick={() => {
            setOpenDecrypt(true);
          }}
          className="flex-shrink-0"
        >
          <UnlockIcon className="w-4 h-4" />
          <span>
            <Trans id="tUYydg" /* Unlock Now */ />
          </span>
        </MiniActionButton>
      </ApiKeysAreLockedRow>
    );
  }
  return null;
}
