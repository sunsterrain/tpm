import { LoadingSpinner } from "../icons/LoadingSpinner.jsx";
import { useLingui, Trans } from "@lingui/react";
import { useEffect, useMemo, useState } from "react";
import "react-hot-toast";
import { v4 as uuidv4 } from "uuid";
import { useRouter } from "next/router";
import { AppDialog } from "../Dialog.jsx";
import { getApiOrigin } from "../ChatUtilities.jsx";
import Cookies from "js-cookie";
import "../LocalState.jsx";
import { useInstalledPlugins } from "./InstalledPluginsHook.jsx";
import { useChatRuntimeContext } from "../chat/ChatRuntimeContext.jsx";
import PluginImportAndValidation from "./PluginImportAndValidation.jsx";
import { Stack } from "../components/ui/Stack.jsx";
import { CenteredActions } from "../components/ui/CenteredActions.jsx";

import { TextLink } from "../components/ui/TextLink.jsx";
import { ActionButton } from "../components/ui/ActionButton.jsx";
import { ImportErrorHeading } from "../components/text/ImportErrorHeading.jsx";
import { ImportLoadingHeading } from "../components/text/ImportLoadingHeading.jsx";
import { Important0YouAlreadyHText } from "./PluginImportDialogElements.jsx";
const unableToImportPluginMessage = {
  id: "2sahWU" /* Unable to import plugin. Please try again. */,
};
function PluginImportDialog({ open, setOpen, id, chatPlugins = [], onImport }) {
  const [isDisabled, setIsDisabled] = useState(false);
  const [importedPlugin, setImportedPlugin] = useState(null);
  const [userMessage, setUserMessage] = useState(null);
  const _ = useRouter();
  const [installedPlugins, setInstalledPlugins] = useInstalledPlugins(null);
  const { i18n } = useLingui();
  const chatRuntimeContext = useChatRuntimeContext();
  const items = useMemo(
    () => [...chatPlugins, ...(installedPlugins || [])],
    [chatPlugins, installedPlugins],
  );
  useEffect(() => {
    if (open) {
      if (id) importPluginByID(id);
      else {
        importPluginByID(_?.query?.import_plugin);
        _.replace(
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
  }, [open, id]);
  const isAlreadyInstalled = useMemo(
    () =>
      !!importedPlugin &&
      !!items.find((item) => item.id === importedPlugin.data.id),
    [importedPlugin, items],
  );
  const importPluginByID = async (id) => {
    if (id) {
      setIsDisabled(true);
      setUserMessage("");
      if (PluginImportAndValidation.GITHUB_PLUGIN_REGEX.test(id)) {
        try {
          const plugin = await PluginImportAndValidation.fetchPluginFromGithub(
            id,
            {
              uuid: uuidv4(),
            },
          );
          setImportedPlugin({
            data: plugin,
          });
        } catch (error) {
          console.error(error);
          setUserMessage(i18n._(unableToImportPluginMessage));
        }
      } else {
        await new Promise((resolve) => setTimeout(resolve, 2e3));
        try {
          const response = await fetch(
            getApiOrigin(chatRuntimeContext.serverHostConfig?.orgURL) +
              "/api/shared_plugins/" +
              id,
            {
              headers: {
                "Content-Type": "application/json",
                Authorization: "Bearer " + Cookies.get("org_token"),
              },
            },
          );
          if (response.status >= 400) {
            const responseData = await response.json();
            setUserMessage(
              responseData.userMessage || i18n._(unableToImportPluginMessage),
            );
            setIsDisabled(false);
            return;
          }
          if (!response.ok) {
            setUserMessage(i18n._(unableToImportPluginMessage));
            setIsDisabled(false);
            return;
          }
          const responseData = await response.json();
          setImportedPlugin(responseData);
        } catch (error) {
          setUserMessage(i18n._(unableToImportPluginMessage));
          console.error(error);
        }
      }
      setIsDisabled(false);
    }
  };
  return (
    <AppDialog
      data-element-id="plugins-import-dialog"
      wide={true}
      showCloseButton={false}
      open={open}
      setOpen={setOpen}
    >
      <Stack padding="4">
        {isDisabled ? (
          <ImportLoadingHeading>
            <LoadingSpinner />
            <span>
              <Trans id="r53GSi" /* Loading Plugin... */ />
            </span>
          </ImportLoadingHeading>
        ) : null}
        {userMessage ? (
          <ImportErrorHeading>{userMessage}</ImportErrorHeading>
        ) : null}
        {importedPlugin ? (
          <Stack textSize="lg" textAlign="center">
            <Stack my="4" textSize="lg" textAlign="center">
              <Trans
                id="zjeHGx"
                /* Import Plugin <0>{0}</0>? */ values={{
                  0: importedPlugin?.data?.title,
                }}
                components={{
                  0: <b />,
                }}
              />
            </Stack>
            <Stack mt="4" textSize="lg" textAlign="center">
              <TextLink
                data-element-id="plugins-import-source-link"
                variant="link"
                href={
                  PluginImportAndValidation.GITHUB_PLUGIN_REGEX.test(id)
                    ? importedPlugin.data?.githubURL
                    : getApiOrigin(
                        chatRuntimeContext.serverHostConfig?.orgURL,
                      ) + `/plugins/${importedPlugin?.id}`
                }
                target="_blank"
              >
                <Trans id="SZw9tS" /* View Details */ />
              </TextLink>
            </Stack>
            {isAlreadyInstalled && (
              <Important0YouAlreadyHText>
                <Trans
                  id="q1Iujb"
                  /* <0>⚠️ Important: </0>You already have this plugin. <1/> (ID: {0}).<2/><3/>Do you want to r... */ values={{
                    0: importedPlugin.data.id,
                  }}
                  components={{
                    0: <b />,
                    1: <br />,
                    2: <br />,
                    3: <br />,
                  }}
                />
              </Important0YouAlreadyHText>
            )}
            <CenteredActions mt="6" wrapItems gap="2">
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
                gap="2"
                scale="base"
                disabled={isDisabled}
              >
                {isAlreadyInstalled ? (
                  <Trans id="2iY5s_" /* Import & Replace */ />
                ) : (
                  <Trans id="T_YuOx" /* Import Plugin */ />
                )}
              </ActionButton>
              <ActionButton
                data-element-id="plugins-import-cancel-button"
                onClick={() => setOpen(false)}
                variant="danger"
                gap="2"
                scale="base"
                disabled={isDisabled}
              >
                <Trans id="dEgA5A" /* Cancel */ />
              </ActionButton>
            </CenteredActions>
          </Stack>
        ) : null}
      </Stack>
    </AppDialog>
  );
}
export { PluginImportDialog };
