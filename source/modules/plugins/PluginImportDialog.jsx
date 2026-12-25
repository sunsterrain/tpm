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
import { Text } from "../components/ui/Text.jsx";
import { Heading } from "../components/ui/Heading.jsx";
import { TextLink } from "../components/ui/TextLink.jsx";
import { ActionButton } from "../components/ui/ActionButton.jsx";
const message2sahWU = {
  id: "2sahWU" /* Unable to import plugin. Please try again. */,
};
function PluginImportDialog({ open, setOpen, id, chatPlugins = [], onImport }) {
  const [isDisabled, setIsDisabled] = useState(false);
  const [state, setState] = useState(null);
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
    } else setState(null);
  }, [open, id]);
  const isAlreadyInstalled = useMemo(
    () => !!state && !!items.find((item) => item.id === state.data.id),
    [state, items],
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
          setState({
            data: plugin,
          });
        } catch (error) {
          console.error(error);
          setUserMessage(i18n._(message2sahWU));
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
            setUserMessage(responseData.userMessage || i18n._(message2sahWU));
            setIsDisabled(false);
            return;
          }
          if (!response.ok) {
            setUserMessage(i18n._(message2sahWU));
            setIsDisabled(false);
            return;
          }
          const responseData = await response.json();
          setState(responseData);
        } catch (error) {
          setUserMessage(i18n._(message2sahWU));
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
          <Heading
            scale="lg"
            className="text-center"
            my="10"
            layout="row"
            extraClassName="justify-center"
            gap="2"
          >
            <LoadingSpinner />
            <span>
              <Trans id="r53GSi" /* Loading Plugin... */ />
            </span>
          </Heading>
        ) : null}
        {userMessage ? (
          <Heading scale="lg" tone="error" layout="center" my="10">
            {userMessage}
          </Heading>
        ) : null}
        {state ? (
          <Stack textSize="lg" textAlign="center">
            <Stack my="4" textSize="lg" textAlign="center">
              <Trans
                id="zjeHGx"
                /* Import Plugin <0>{0}</0>? */ values={{
                  0: state?.data?.title,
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
                    ? state.data?.githubURL
                    : getApiOrigin(
                        chatRuntimeContext.serverHostConfig?.orgURL,
                      ) + `/plugins/${state?.id}`
                }
                target="_blank"
              >
                <Trans id="SZw9tS" /* View Details */ />
              </TextLink>
            </Stack>
            {isAlreadyInstalled && (
              <Text block mt="2" className="text-orange-500" scale="sm">
                <Trans
                  id="q1Iujb"
                  /* <0>⚠️ Important: </0>You already have this plugin. <1/> (ID: {0}).<2/><3/>Do you want to r... */ values={{
                    0: state.data.id,
                  }}
                  components={{
                    0: <b />,
                    1: <br />,
                    2: <br />,
                    3: <br />,
                  }}
                />
              </Text>
            )}
            <CenteredActions mt="6" wrapItems gap="2">
              <ActionButton
                data-element-id="plugins-import-confirm-button"
                onClick={() =>
                  void (onImport
                    ? onImport({
                        ...state.data,
                        internalPlugin: undefined,
                      })
                    : setInstalledPlugins((previousInstalledPlugins = []) => [
                        ...previousInstalledPlugins.filter(
                          (previousInstalledPlugin) =>
                            previousInstalledPlugin.id !== state.data.id,
                        ),
                        {
                          ...state.data,
                          uuid: uuidv4(),
                          syncedAt: null,
                          createdAt: new Date(),
                          internalPlugin: undefined,
                        },
                      ]),
                  setOpen(false))
                }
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
