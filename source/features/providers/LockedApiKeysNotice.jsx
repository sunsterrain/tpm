import { UnlockSolidIcon } from "../../shared/icons/UnlockSolidIcon.jsx";
import { useProviders } from "./useProviders.js";
import { useChatRuntimeContext } from "../chat/ChatRuntimeContext.jsx";
import { Trans } from "@lingui/react";
import { Stack } from "../../shared/ui/Stack.jsx";
import { MiniActionButton } from "../../shared/ui/buttons/MiniActionButton.jsx";
import { ApiKeysAreLockedRow } from "./ApiKeysAreLockedRow.jsx";

export function LockedApiKeysNotice({ setOpenDecrypt }) {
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
                  .filter((settingDefinition) => settingDefinition.type === "password")
                  .map((settingDefinition) => providerSettingsByID[settingDefinition.name])
              : [];
          })
          .filter((item) => typeof item == "string" && item.startsWith("encrypted-")).length) > 0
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
          <UnlockSolidIcon className="w-4 h-4" />
          <span>
            <Trans id="tUYydg" /* Unlock Now */ />
          </span>
        </MiniActionButton>
      </ApiKeysAreLockedRow>
    );
  }
  return null;
}
