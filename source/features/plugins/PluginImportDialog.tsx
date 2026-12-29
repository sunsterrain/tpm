import type { Plugin } from "../../shared/types";
import { PluginImportConfirmation } from "./PluginImportConfirmation.tsx";
import { LoadingSpinner } from "../../shared/icons/LoadingSpinner.tsx";
import { useLingui, Trans } from "@lingui/react";
import { useEffect, useMemo, useState } from "react";
import { v4 as uuidv4 } from "uuid";
import { useRouter } from "next/router";
import { AppDialog } from "../../shared/ui/Dialog.tsx";
import { getApiOrigin } from "../../services/api/appUrls.ts";
import Cookies from "js-cookie";
import { useInstalledPlugins } from "./useInstalledPlugins.ts";
import { useChatRuntimeContext } from "../chat/ChatRuntimeContext.tsx";
import PluginImportAndValidation from "./PluginImportAndValidation.ts";
import { Stack } from "../../shared/ui/Stack.tsx";

import { ImportErrorHeading } from "../../shared/ui/text/ImportErrorHeading.tsx";
import { ImportLoadingHeading } from "../../shared/ui/text/ImportLoadingHeading.tsx";
import type { Dispatch, SetStateAction } from "react";

const unableToImportPluginMessage = {
  id: "2sahWU" /* Unable to import plugin. Please try again. */,
};

interface PluginImportDialogProps {
  open: boolean;
  setOpen: Dispatch<SetStateAction<boolean>>;
  sharedPluginID?: string;
  chatPlugins?: Plugin[];
  onImport?: () => void;
  orgPlugins?: any;
}

export function PluginImportDialog({
  open,
  setOpen,
  sharedPluginID,
  chatPlugins = [],
  onImport,
}: PluginImportDialogProps) {
  const [isImporting, setIsImporting] = useState(false);
  const [importedPlugin, setImportedPlugin] = useState<{ data: any } | null>(null);
  const [userMessage, setUserMessage] = useState<string | null>(null);
  const router = useRouter();
  const [installedPlugins, setInstalledPlugins] = useInstalledPlugins(null);
  const { i18n } = useLingui();
  const chatRuntimeContext = useChatRuntimeContext();
  const knownPlugins = useMemo(
    () => [...chatPlugins, ...(installedPlugins || [])],
    [chatPlugins, installedPlugins],
  );
  useEffect(() => {
    if (open) {
      if (sharedPluginID) importPluginByID(sharedPluginID);
      else {
        importPluginByID(router?.query?.import_plugin);
        router.replace(
          {
            pathname: "/",
          },
          undefined,
          {
            shallow: true,
          },
        );
      }
    } else setImportedPlugin(null);
  }, [open, sharedPluginID]);
  const isAlreadyInstalled = useMemo(
    () => !!importedPlugin && !!knownPlugins.find((item) => item.id === importedPlugin.data.id),
    [importedPlugin, knownPlugins],
  );
  const importPluginByID = async (sharedPluginID: string) => {
    if (sharedPluginID) {
      setIsImporting(true);
      setUserMessage("");
      if (PluginImportAndValidation.GITHUB_PLUGIN_REGEX.test(sharedPluginID)) {
        try {
          const plugin = await PluginImportAndValidation.fetchPluginFromGithub(sharedPluginID, {
            uuid: uuidv4(),
          });
          setImportedPlugin({
            data: plugin,
          });
        } catch (error) {
          console.error(error);
          setUserMessage(i18n._(unableToImportPluginMessage));
        }
      } else {
        await new Promise((resolve) => setTimeout(resolve, 2000));
        try {
          const response = await fetch(
            getApiOrigin(chatRuntimeContext.serverHostConfig?.orgURL) +
              "/api/shared_plugins/" +
              sharedPluginID,
            {
              headers: {
                "Content-Type": "application/json",
                Authorization: "Bearer " + Cookies.get("org_token"),
              },
            },
          );
          if (response.status >= 400) {
            const responseData = await response.json();
            setUserMessage(responseData.userMessage || i18n._(unableToImportPluginMessage));
            setIsImporting(false);
            return;
          }
          if (!response.ok) {
            setUserMessage(i18n._(unableToImportPluginMessage));
            setIsImporting(false);
            return;
          }
          const responseData = await response.json();
          setImportedPlugin(responseData);
        } catch (error) {
          setUserMessage(i18n._(unableToImportPluginMessage));
          console.error(error);
        }
      }
      setIsImporting(false);
    }
  };
  return (
    <AppDialog
      data-element-id="plugins-import-dialog"
      size="lg"
      showCloseButton={false}
      open={open}
      setOpen={setOpen}
    >
      <Stack padding="4">
        {isImporting ? (
          <ImportLoadingHeading>
            <LoadingSpinner />
            <span>
              <Trans id="r53GSi" /* Loading Plugin... */ />
            </span>
          </ImportLoadingHeading>
        ) : null}
        {userMessage ? <ImportErrorHeading>{userMessage}</ImportErrorHeading> : null}
        {importedPlugin ? (
          <PluginImportConfirmation
            importedPlugin={importedPlugin}
            sharedPluginID={sharedPluginID}
            chatRuntimeContext={chatRuntimeContext}
            isAlreadyInstalled={isAlreadyInstalled}
            onImport={onImport}
            setInstalledPlugins={setInstalledPlugins}
            setOpen={setOpen}
            isDisabled={isImporting}
          />
        ) : null}
      </Stack>
    </AppDialog>
  );
}
