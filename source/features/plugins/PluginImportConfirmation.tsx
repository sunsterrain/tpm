import type { ChatRuntime } from "../chat/ChatRuntimeContext.tsx";
import type { Plugin } from "../../shared/types";

import { Trans } from "@lingui/react";
import PluginImportAndValidation from "./PluginImportAndValidation.ts";
import { getApiOrigin } from "../../services/api/appUrls.ts";

import { ActionButton } from "../../shared/ui/ActionButton.tsx";
import { v4 as uuidv4 } from "uuid";
import type { Dispatch, SetStateAction } from "react";

interface PluginImportConfirmationProps {
  importedPlugin: any;
  sharedPluginID: string | undefined;
  chatRuntimeContext: ChatRuntime;
  isAlreadyInstalled: boolean;
  onImport?: ((value: any) => void) | undefined;
  setInstalledPlugins: (pluginsOrUpdater: (previousInstalledPlugins?: Plugin[]) => any[]) => void;
  setOpen: Dispatch<SetStateAction<boolean>>;
  isDisabled: boolean;
}

export function PluginImportConfirmation({
  importedPlugin,
  sharedPluginID,
  chatRuntimeContext,
  isAlreadyInstalled,
  onImport,
  setInstalledPlugins,
  setOpen,
  isDisabled,
}: PluginImportConfirmationProps) {
  return (
    <div className="text-lg text-center">
      <div className="my-4 text-lg text-center">
        <Trans
          id="Import Plugin <0>{0}</0>?"
          values={{
            0: importedPlugin?.data?.title,
          }}
          components={{
            0: <b />,
          }}
        />
      </div>
      <div className="mt-4 text-lg text-center">
        <a
          data-element-id="plugins-import-source-link"
          className="hover:underline text-blue-500"
          href={
            PluginImportAndValidation.GITHUB_PLUGIN_REGEX.test(sharedPluginID!)
              ? importedPlugin.data?.githubURL
              : getApiOrigin(chatRuntimeContext.serverHostConfig?.orgURL) +
                `/plugins/${importedPlugin?.id}`
          }
          target="_blank"
        >
          <Trans id="View Details" />
        </a>
      </div>
      {isAlreadyInstalled && (
        <span className="block mt-2 text-orange-500 text-sm">
          <Trans
            id="<0>⚠️ Important: </0>You already have this plugin. <1/> (ID: {0}).<2/><3/>Do you want to replace the old plugin with this new one?"
            values={{
              0: importedPlugin.data.id,
            }}
            components={{
              0: <b />,
              1: <br />,
              2: <br />,
              3: <br />,
            }}
          />
        </span>
      )}
      <div className="text-center flex items-center justify-center mt-6 flex-wrap gap-2">
        <ActionButton
          data-element-id="plugins-import-confirm-button"
          onClick={() => {
            if (onImport) {
              onImport({
                ...importedPlugin.data,
                internalPlugin: undefined,
              });
            } else {
              setInstalledPlugins((previousInstalledPlugins = []) => [
                ...previousInstalledPlugins.filter(
                  (previousInstalledPlugin) =>
                    previousInstalledPlugin.id !== importedPlugin.data.id,
                ),
                {
                  ...importedPlugin.data,
                  uuid: uuidv4(),
                  syncedAt: null,
                  createdAt: new Date(),
                  internalPlugin: undefined,
                },
              ]);
            }
            setOpen(false);
          }}
          className="gap-2"
          scale="base"
          disabled={isDisabled}
        >
          {isAlreadyInstalled ? <Trans id={"Import & Replace"} /> : <Trans id="Import Plugin" />}
        </ActionButton>
        <ActionButton
          data-element-id="plugins-import-cancel-button"
          onClick={() => setOpen(false)}
          variant="danger"
          className="gap-2"
          scale="base"
          disabled={isDisabled}
        >
          <Trans id="Cancel" />
        </ActionButton>
      </div>
    </div>
  );
}
