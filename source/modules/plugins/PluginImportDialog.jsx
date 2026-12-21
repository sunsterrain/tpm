import { LoadingSpinner } from "../icons/LoadingSpinner.jsx";
import "react/jsx-runtime";
import { useLingui, Trans } from "@lingui/react";
import * as React from "react";
import * as ReactHotToastPackage from "react-hot-toast";
const ReactHotToastImport = {
  K: ReactHotToastPackage["Toaster"],
  c: ReactHotToastPackage["toast"],
  U: ReactHotToastPackage["toast"],
};
import { uuidv4 } from "../state/UuidUtilities.jsx";
import * as NextRouter from "next/router";
import { AppDialog } from "../Dialog.jsx";
import { getApiOrigin } from "../ChatUtilities.jsx";
import JsCookieJsCookie from "js-cookie";
import { LocalStateApi as LocalStateApiImport } from "../LocalState.jsx";
import { InstalledPluginsHook } from "./InstalledPluginsHook.jsx";
import { useChatRuntimeContext } from "../chat/ChatRuntimeContext.jsx";
import PluginImportAndValidation from "./PluginImportAndValidation.jsx";
import { Stack } from "../components/ui/Stack.jsx";
import { Text } from "../components/ui/Text.jsx";
import { TextLink } from "../components/ui/TextLink.jsx";
import { Button } from "../components/ui/Button.jsx";
ReactHotToastImport;
LocalStateApiImport;
let message2sahWU = {
  id: "2sahWU",
};
function PluginImportDialog({
  open,
  setOpen,
  id: id,
  chatPlugins = [],
  onImport,
}) {
  let [isDisabled, setIsDisabled] = React.useState(false),
    [state, setState] = React.useState(null),
    [state2, setState2] = React.useState(null),
    _ = (0, NextRouter.useRouter)(),
    [value, callback] = InstalledPluginsHook(null),
    { i18n } = useLingui(),
    chatRuntimeContext = useChatRuntimeContext(),
    items = React.useMemo(
      () => [...chatPlugins, ...(value || [])],
      [chatPlugins, value],
    );
  React.useEffect(() => {
    if (open) {
      if (id) callback2(id);
      else {
        callback2(_?.query?.import_plugin);
        _.replace(
          {
            pathname: "/",
          },
          void 0,
          {
            shallow: true,
          },
        );
      }
    } else setState(null);
  }, [open, id]);
  let value2 = React.useMemo(
      () => !!state && !!items.find((item) => item.id === state.data.id),
      [state, items],
    ),
    callback2 = async (value3) => {
      if (value3) {
        setIsDisabled(true);
        setState2("");
        if (PluginImportAndValidation.GITHUB_PLUGIN_REGEX.test(value3))
          try {
            let value4 = await (0,
            PluginImportAndValidation.fetchPluginFromGithub)(value3, {
              uuid: uuidv4(),
            });
            setState({
              data: value4,
            });
          } catch (error) {
            console.error(error);
            setState2(i18n._(message2sahWU));
          }
        else {
          await new Promise((resolve) => setTimeout(resolve, 2e3));
          try {
            let response = await fetch(
              getApiOrigin(chatRuntimeContext.serverHostConfig?.orgURL) +
                "/api/shared_plugins/" +
                value3,
              {
                headers: {
                  "Content-Type": "application/json",
                  Authorization: "Bearer " + JsCookieJsCookie.get("org_token"),
                },
              },
            );
            if (response.status >= 400) {
              let data = await response.json();
              setState2(data.userMessage || i18n._(message2sahWU));
              setIsDisabled(false);
              return;
            }
            if (!response.ok) {
              setState2(i18n._(message2sahWU));
              setIsDisabled(false);
              return;
            }
            let data2 = await response.json();
            setState(data2);
          } catch (error) {
            setState2(i18n._(message2sahWU));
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
          <Text
            as="h2"
            scale="lg"
            layout="row"
            gap="2"
            className="text-center my-10 justify-center"
          >
            <LoadingSpinner />
            <span>
              <Trans id="r53GSi" />
            </span>
          </Text>
        ) : null}
        {state2 ? (
          <Text
            as="h2"
            tone="error"
            scale="lg"
            layout="center"
            className="my-10"
          >
            {state2}
          </Text>
        ) : null}
        {state ? (
          <div className="text-lg text-center">
            <div className="my-4 text-lg text-center">
              <Trans
                id="zjeHGx"
                values={{
                  0: state?.data?.title,
                }}
                components={{
                  0: <b />,
                }}
              />
            </div>
            <div className="mt-4 text-lg text-center">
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
                <Trans id="SZw9tS" />
              </TextLink>
            </div>
            {value2 && (
              <Text as="span" scale="sm" block className="mt-2 text-orange-500">
                <Trans
                  id="q1Iujb"
                  values={{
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
            <Stack
              layout="wrap"
              align="center"
              justify="center"
              gap="2"
              textAlign="center"
              className="mt-6"
            >
              <Button
                data-element-id="plugins-import-confirm-button"
                onClick={() =>
                  void (onImport
                    ? onImport({
                        ...state.data,
                        internalPlugin: void 0,
                      })
                    : callback((items2 = []) => [
                        ...items2.filter((item) => item.id !== state.data.id),
                        {
                          ...state.data,
                          uuid: uuidv4(),
                          syncedAt: null,
                          createdAt: new Date(),
                          internalPlugin: void 0,
                        },
                      ]),
                  setOpen(false))
                }
                variant="primary"
                rounded="md"
                weight="medium"
                layout="inlineRow"
                gap="2"
                focusRing
                scale="base"
                padding="md"
                disabled={isDisabled}
              >
                {value2 ? <Trans id="2iY5s_" /> : <Trans id="T_YuOx" />}
              </Button>
              <Button
                data-element-id="plugins-import-cancel-button"
                onClick={() => setOpen(false)}
                variant="danger"
                rounded="md"
                weight="medium"
                layout="inlineRow"
                gap="2"
                focusRing
                scale="base"
                padding="md"
                disabled={isDisabled}
              >
                <Trans id="dEgA5A" />
              </Button>
            </Stack>
          </div>
        ) : null}
      </Stack>
    </AppDialog>
  );
}
export { PluginImportDialog };
