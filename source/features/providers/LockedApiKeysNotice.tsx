import type { ComponentProps } from "react";
import type { PluginSettingDefinition } from "../../shared/types";
import { UnlockSolidIcon } from "../../shared/icons/libraryIcons.ts";
import { useProviders } from "./useProviders.ts";
import { useChatRuntimeContext } from "../chat/ChatRuntimeContext.tsx";
import { Trans } from "@lingui/react";

import { MiniActionButton } from "../../shared/ui/buttons/MiniActionButton.tsx";

function ApiKeysAreLockedRow(props: ComponentProps<"div">) {
  return (
    <div
      className="flex items-center justify-center text-white bg-red-900 p-2 text-xs font-medium gap-2 border-white/20 border-t"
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
        <div className="text-start">
          <Trans id="API keys are locked" />
        </div>
        <MiniActionButton
          icon={<UnlockSolidIcon className="w-4 h-4" />}
          data-element-id="api-keys-unlock-button"
          onClick={() => {
            setOpenDecrypt(true);
          }}
          className="flex-shrink-0"
        >
          <Trans id="Unlock Now" />
        </MiniActionButton>
      </ApiKeysAreLockedRow>
    );
  }
  return null;
}
