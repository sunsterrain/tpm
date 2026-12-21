import * as NextRouter from "next/router";
import * as React from "react";
import "../ChatPage.jsx";
import { AppDialog } from "../Dialog.jsx";
import { getOAuthStorageKey } from "../ModelResponse.jsx";
import { i18n } from "@lingui/core";
import { Trans } from "@lingui/react";
export function OauthCallbackDialogView() {
  let e = (0, NextRouter.useRouter)(),
    [t, s] = React.useState(false),
    [a, n] = React.useState(null),
    query = e.query;
  React.useEffect(() => {
    if (query.state)
      try {
        let e = {
            ...query,
            timestamp: Date.now(),
          },
          t = getOAuthStorageKey(query.state);
        localStorage.setItem(t, JSON.stringify(e));
        s(true);
      } catch (error) {
        console.error("Failed to save OAuth callback params", error);
        n(
          i18n._({
            id: "3bFjpl",
          }),
        );
        s(true);
      }
  }, [query]);
  return (
    <AppDialog
      data-element-id="oauth-callback-dialog"
      open={t}
      setOpen={() => {}}
      showCloseButton={false}
    >
      <div className="p-4 flex items-center justify-center flex-col gap-2">
        <div className="text-center">
          {a ? (
            <div className="text-xl font-semibold">
              <Trans id="htuqBH" />
            </div>
          ) : (
            <div className="text-xl font-semibold">
              <Trans id="EswTGJ" />
            </div>
          )}
          <div className="my-2">
            <Trans id="acFGPW" />
          </div>
          <button
            data-element-id="oauth-callback-close-button"
            onClick={() => {
              window.close();
            }}
            className="inline-flex items-center px-3 py-1.5 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:bg-gray-400 gap-2"
          >
            <span>
              <Trans id="aRI3Om" />
            </span>
          </button>
        </div>
        {a ? <div className="text-red-500">{a}</div> : null}
      </div>
    </AppDialog>
  );
}
