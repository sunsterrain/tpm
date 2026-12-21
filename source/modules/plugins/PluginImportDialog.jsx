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
ReactHotToastImport;
LocalStateApiImport;
let p = {
  id: "2sahWU",
};
function PluginImportDialog({
  open,
  setOpen,
  id: f,
  chatPlugins = [],
  onImport,
}) {
  let [b, j] = React.useState(false),
    [v, y] = React.useState(null),
    [w, k] = React.useState(null),
    _ = (0, NextRouter.useRouter)(),
    [N, S] = InstalledPluginsHook(null),
    { i18n } = useLingui(),
    O = useChatRuntimeContext(),
    I = React.useMemo(() => [...chatPlugins, ...(N || [])], [chatPlugins, N]);
  React.useEffect(() => {
    if (open) {
      if (f) T(f);
      else {
        T(_?.query?.import_plugin);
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
    } else y(null);
  }, [open, f]);
  let P = React.useMemo(
      () => !!v && !!I.find((e) => e.id === v.data.id),
      [v, I],
    ),
    T = async (e) => {
      if (e) {
        j(true);
        k("");
        if (PluginImportAndValidation.GITHUB_PLUGIN_REGEX.test(e))
          try {
            let t = await (0, PluginImportAndValidation.fetchPluginFromGithub)(
              e,
              {
                uuid: uuidv4(),
              },
            );
            y({
              data: t,
            });
          } catch (error) {
            console.error(error);
            k(i18n._(p));
          }
        else {
          await new Promise((e) => setTimeout(e, 2e3));
          try {
            let t = await fetch(
              getApiOrigin(O.serverHostConfig?.orgURL) +
                "/api/shared_plugins/" +
                e,
              {
                headers: {
                  "Content-Type": "application/json",
                  Authorization: "Bearer " + JsCookieJsCookie.get("org_token"),
                },
              },
            );
            if (t.status >= 400) {
              let e = await t.json();
              k(e.userMessage || i18n._(p));
              j(false);
              return;
            }
            if (!t.ok) {
              k(i18n._(p));
              j(false);
              return;
            }
            let s = await t.json();
            y(s);
          } catch (error) {
            k(i18n._(p));
            console.error(error);
          }
        }
        j(false);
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
      <div className="p-4">
        {b ? (
          <h2 className="text-lg text-center my-10 flex items-center justify-center gap-2">
            <LoadingSpinner />
            <span>
              <Trans id="r53GSi" />
            </span>
          </h2>
        ) : null}
        {w ? (
          <h2 className="text-lg text-red-500 text-center my-10">{w}</h2>
        ) : null}
        {v ? (
          <div className="text-lg text-center">
            <div className="my-4 text-lg text-center">
              <Trans
                id="zjeHGx"
                values={{
                  0: v?.data?.title,
                }}
                components={{
                  0: <b />,
                }}
              />
            </div>
            <div className="mt-4 text-lg text-center">
              <a
                data-element-id="plugins-import-source-link"
                className="text-blue-500 hover:underline"
                href={
                  PluginImportAndValidation.GITHUB_PLUGIN_REGEX.test(f)
                    ? v.data?.githubURL
                    : getApiOrigin(O.serverHostConfig?.orgURL) +
                      `/plugins/${v?.id}`
                }
                target="_blank"
              >
                <Trans id="SZw9tS" />
              </a>
            </div>
            {P && (
              <span className="block mt-2 text-orange-500 text-sm">
                <Trans
                  id="q1Iujb"
                  values={{
                    0: v.data.id,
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
            <div className="mt-6 text-center flex items-center justify-center flex-wrap gap-2">
              <button
                data-element-id="plugins-import-confirm-button"
                onClick={() =>
                  void (onImport
                    ? onImport({
                        ...v.data,
                        internalPlugin: void 0,
                      })
                    : S((e = []) => [
                        ...e.filter((e) => e.id !== v.data.id),
                        {
                          ...v.data,
                          uuid: uuidv4(),
                          syncedAt: null,
                          createdAt: new Date(),
                          internalPlugin: void 0,
                        },
                      ]),
                  setOpen(false))
                }
                className="inline-flex items-center px-4 py-2 border border-transparent text-base font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:bg-gray-400 gap-2"
                disabled={b}
              >
                {P ? <Trans id="2iY5s_" /> : <Trans id="T_YuOx" />}
              </button>
              <button
                data-element-id="plugins-import-cancel-button"
                onClick={() => setOpen(false)}
                className="inline-flex items-center px-4 py-2 border border-transparent text-base font-medium rounded-md shadow-sm text-white bg-red-600 hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500 disabled:bg-gray-400 gap-2"
                disabled={b}
              >
                <Trans id="dEgA5A" />
              </button>
            </div>
          </div>
        ) : null}
      </div>
    </AppDialog>
  );
}
export { PluginImportDialog };
