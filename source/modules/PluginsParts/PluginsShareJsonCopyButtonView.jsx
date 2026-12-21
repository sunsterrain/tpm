import { Highlight } from "../Plugins.jsx";
import { useLingui, Trans } from "@lingui/react";
import * as React from "react";
export function PluginsShareJsonCopyButtonView({ plugin }) {
  let { _: a } = useLingui(),
    [l, i] = React.useState(!1),
    r = () => {
      let { system, org, isServerPlugin, deletedAt, syncedAt, ...n } = plugin;
      return JSON.stringify(n, null, 4);
    };
  return plugin ? (
    <div>
      <div className="text-center font-semibold my-5">
        <Trans id="zTGSja" />
      </div>
      <div className="text-center space-x-2">
        <button
          data-element-id="plugins-share-json-copy-button"
          onClick={() => {
            navigator.clipboard.writeText(r());
            i(!0);
            setTimeout(() => {
              i(!1);
            }, 2e3);
          }}
          className="rounded-full bg-white py-1 px-2.5 text-sm font-semibold text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 hover:bg-gray-50"
        >
          {a(
            l
              ? {
                  id: "PiH3UR",
                }
              : {
                  id: "EXTouI",
                },
          )}
        </button>
        <button
          data-element-id="plugins-share-json-download-button"
          onClick={() => {
            let t = window.document.createElement("a");
            t.setAttribute(
              "href",
              "data:application/json;charset=utf-8," + encodeURIComponent(r()),
            );
            t.setAttribute("download", `plugin-${plugin.uuid}.json`);
            t.click();
          }}
          className="rounded-full bg-white py-1 px-2.5 text-sm font-semibold text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 hover:bg-gray-50"
        >
          <Trans id="egdeNe" />
        </button>
      </div>
      <Highlight.U language="json">{r()}</Highlight.U>
    </div>
  ) : null;
}
