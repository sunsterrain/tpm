import * as React from "react";
import "../ChatPage.jsx";
import { AppDialog } from "../Dialog.jsx";
import { isIndexedDbAvailable } from "../Storage.jsx";
import { useServerHostConfig } from "../state/ServerHostConfigContext.jsx";
import { Trans } from "@lingui/react";
export function UnsupportedBrowserDialogView() {
  let [e, t] = React.useState(false),
    s = useServerHostConfig(),
    a = s?.managed;
  React.useEffect(() => {
    let e = true;
    (async () => {
      let s = await isIndexedDbAvailable();
      e && !s && t(true);
    })();
    return () => {
      e = false;
    };
  }, []);
  return (
    <AppDialog
      data-element-id="unsupported-browser-dialog"
      open={e}
      setOpen={t}
      wide={true}
      showCloseButton={true}
    >
      <h2 className="text-center text-xl font-bold flex items-center justify-center space-x-2">
        <span>
          <Trans id="R5Gu8_" />
        </span>
      </h2>
      <div className="my-2 text-sm">
        <Trans id="XsE9yb" />
      </div>
      <ol className="mt-4 space-y-2 text-sm text-gray-700 dark:text-gray-200 list-decimal list-inside">
        <li>
          <Trans
            id="qcA9Pi"
            components={{
              0: <b />,
            }}
          />
        </li>
        <li>
          <Trans id="ru9KKl" />
        </li>
        <li>{a ? <Trans id="TXFHfk" /> : <Trans id="b2RF6I" />}</li>
        <li>
          {a ? (
            <Trans id="HcUUHG" />
          ) : (
            <Trans
              id="jEEvA9"
              components={{
                0: (
                  <a
                    data-element-id="unsupported-browser-support-email-link"
                    href="mailto:support@typingmind.com"
                    className="text-blue-600 hover:underline"
                  />
                ),
              }}
            />
          )}
        </li>
      </ol>
    </AppDialog>
  );
}
