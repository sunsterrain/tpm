import type { PluginSettingDefinition } from "../../shared/types";
import { UnlockSolidIcon } from "../../shared/icons/libraryIcons.ts";
import { useProviders } from "./useProviders.ts";
import { useChatRuntimeContext } from "../chat/ChatRuntimeContext.tsx";
import { Trans } from "@lingui/react";
import { Stack } from "../../shared/ui/Stack.tsx";
import { MiniActionButton } from "../../shared/ui/buttons/MiniActionButton.tsx";
import { CenteredRow } from "../../shared/ui/CenteredRow.tsx";
import type { StackProps } from "../../shared/ui/Stack.tsx";

function ApiKeysAreLockedRow(props: StackProps) {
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
      {...props}
    />
  );
}

export function LockedApiKeysNotice({
  setOpenDecrypt,
}: {
  setOpenDecrypt: (value: boolean) => void;
}) {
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
                    (settingDefinition: PluginSettingDefinition) =>
                      settingDefinition.type === "password",
                  )
                  .map(
                    (settingDefinition: PluginSettingDefinition) =>
                      providerSettingsByID[settingDefinition.name],
                  )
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
          icon={<UnlockSolidIcon className="w-4 h-4" />}
          data-element-id="api-keys-unlock-button"
          onClick={() => {
            setOpenDecrypt(true);
          }}
          shrinkNone
        >
          <Trans id="tUYydg" /* Unlock Now */ />
        </MiniActionButton>
      </ApiKeysAreLockedRow>
    );
  }
  return null;
}
